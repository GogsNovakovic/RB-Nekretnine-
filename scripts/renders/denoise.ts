// Guided denoiser for the path-traced room views: an edge-avoiding à-trous wavelet filter
// (Dammertz et al. 2010) with the variance guidance of SVGF (Schied et al. 2017).
//
// Light, not texture, is what is noisy. So the lighting is filtered with the surface
// colour divided out (from an albedo buffer) and multiplied back in afterwards; the filter
// stops at changes of surface normal and depth, and at brightness changes larger than the
// noise, estimated per pixel from two half-sample images. Wood grain, tiles and fabric stay
// sharp, and so do sun patches and shadow edges. The sky through the windows and mirrors
// are left as traced.
import * as THREE from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const LUM = /* glsl */ `float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }`;

/** Lighting = colour ÷ albedo, and its noise variance from the two half-sample means. */
const demodulate = new THREE.ShaderMaterial({
  uniforms: { tMean: { value: null }, tHalf: { value: null }, tAlb: { value: null }, texel: { value: new THREE.Vector2() } },
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    uniform sampler2D tMean, tHalf, tAlb;
    uniform vec2 texel;
    varying vec2 vUv;
    ${LUM}
    bool bad(vec3 c) { return any(isnan(c)) || any(isinf(c)); }
    void main() {
      vec4 alb = texture2D(tAlb, vUv);
      vec3 m = texture2D(tMean, vUv).rgb;
      vec3 a = texture2D(tHalf, vUv).rgb;
      vec3 d = alb.a > 0.5 ? max(alb.rgb, vec3(0.03)) : vec3(1.0);
      // the odd invalid sample from the tracer must not spread through the filter
      if (bad(m)) m = vec3(0.0);
      if (bad(a)) a = m;
      // fireflies: a lone pixel far brighter than all eight neighbours is cut to their brightest
      if (alb.a > 0.5) {
        float hi = 0.0;
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
          if (i == 0 && j == 0) continue;
          vec3 q = texture2D(tMean, vUv + vec2(float(i), float(j)) * texel).rgb;
          if (bad(q)) continue;
          float l = lum(q);
          hi = max(hi, l);
        }
        float lc = lum(m);
        if (lc > 2.0 * hi + 0.02) {
          m *= max(hi, 1e-4) / lc;
          a = m;
        }
      }
      // M = (A + B) / 2, so (A − M)² estimates the variance of M
      float v = lum((a - m) / d);
      gl_FragColor = vec4(m / d, v * v);
    }`,
  toneMapped: false,
  depthTest: false,
  depthWrite: false,
});

/** One à-trous step: 5 × 5 B3-spline taps `step` pixels apart, weighted by normal, depth and lighting. */
const atrous = new THREE.ShaderMaterial({
  uniforms: {
    tIn: { value: null },
    tND: { value: null },
    tAlb: { value: null },
    texel: { value: new THREE.Vector2() },
    step: { value: 1 },
    sigmaL: { value: 4 },
    sigmaN: { value: 96 },
    sigmaZ: { value: 1.5 },
  },
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    uniform sampler2D tIn, tND, tAlb;
    uniform vec2 texel;
    uniform float step, sigmaL, sigmaN, sigmaZ;
    varying vec2 vUv;
    ${LUM}
    float kern(int i) { return i == 0 ? 0.375 : (i == 1 ? 0.25 : 0.0625); }
    // a surface in both guides (the albedo is multisampled, normal and depth are not, so they can disagree at thin edges)
    bool surface(vec2 uv) { return texture2D(tAlb, uv).a > 0.5 && dot(texture2D(tND, uv).xyz, texture2D(tND, uv).xyz) > 0.25; }
    void main() {
      vec4 c = texture2D(tIn, vUv);
      if (!surface(vUv)) { gl_FragColor = c; return; }
      vec4 nd = texture2D(tND, vUv);
      vec3 n = normalize(nd.xyz);
      float z = nd.w;
      // variance blurred 3 × 3, as SVGF does before every step
      float var = 0.0, vw = 0.0;
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        vec2 uv = vUv + vec2(float(i), float(j)) * texel;
        if (!surface(uv)) continue;
        float k = (i == 0 ? 0.5 : 0.25) * (j == 0 ? 0.5 : 0.25);
        var += k * texture2D(tIn, uv).a;
        vw += k;
      }
      var /= max(vw, 1e-6);
      // depth change per pixel here, so tilted surfaces are not mistaken for edges
      float dzx = abs(texture2D(tND, vUv + vec2(texel.x, 0.0)).w - z);
      float dzy = abs(texture2D(tND, vUv + vec2(0.0, texel.y)).w - z);
      float dz = max(min(max(dzx, dzy), 0.05 * z), 1e-4);
      float lp = lum(c.rgb);
      float sl = sigmaL * sqrt(max(var, 0.0)) + 1e-5;
      vec3 sum = vec3(0.0);
      float wsum = 0.0, vsum = 0.0;
      for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
        vec2 off = vec2(float(i), float(j)) * step;
        vec2 uv = vUv + off * texel;
        if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 || !surface(uv)) continue;
        vec4 q = texture2D(tIn, uv);
        vec4 ndq = texture2D(tND, uv);
        float wn = pow(max(0.0, dot(n, normalize(ndq.xyz))), sigmaN);
        float wz = exp(-abs(z - ndq.w) / (sigmaZ * dz * length(off) + 1e-4));
        float wl = exp(-abs(lp - lum(q.rgb)) / sl);
        float w = kern(i < 0 ? -i : i) * kern(j < 0 ? -j : j) * wn * wz * wl;
        sum += w * q.rgb;
        wsum += w;
        vsum += w * w * q.a;
      }
      gl_FragColor = wsum > 1e-8 ? vec4(sum / wsum, vsum / (wsum * wsum)) : c;
    }`,
  toneMapped: false,
  depthTest: false,
  depthWrite: false,
});

/** Final image: lighting × albedo (or the traced colour where unfiltered), white balance, then the renderer's tone mapping and sRGB. */
const compose = new THREE.ShaderMaterial({
  uniforms: { tLight: { value: null }, tMean: { value: null }, tAlb: { value: null }, wb: { value: new THREE.Vector3(1, 1, 1) }, filtered: { value: 1 } },
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    uniform sampler2D tLight, tMean, tAlb;
    uniform vec3 wb;
    uniform float filtered;
    varying vec2 vUv;
    void main() {
      vec4 alb = texture2D(tAlb, vUv);
      vec3 c = texture2D(tMean, vUv).rgb;
      if (filtered > 0.5 && alb.a > 0.5) {
        vec3 f = texture2D(tLight, vUv).rgb * max(alb.rgb, vec3(0.03));
        if (!any(isnan(f)) && !any(isinf(f))) c = f;
      }
      if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0);
      gl_FragColor = vec4(c * wb, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  depthTest: false,
  depthWrite: false,
});

const copy = new THREE.ShaderMaterial({
  uniforms: { tSrc: { value: null } },
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    uniform sampler2D tSrc;
    varying vec2 vUv;
    void main() { gl_FragColor = texture2D(tSrc, vUv); }`,
  toneMapped: false,
  depthTest: false,
  depthWrite: false,
});

/** World normal and view depth, for the filter's edge stops. */
const normalDepth = new THREE.ShaderMaterial({
  vertexShader: /* glsl */ `
    varying vec3 vN;
    varying float vZ;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vZ = -mv.z;
      vN = mat3(modelMatrix) * normal;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */ `
    varying vec3 vN;
    varying float vZ;
    void main() {
      vec3 n = normalize(vN);
      if (!gl_FrontFacing) n = -n;
      gl_FragColor = vec4(n, vZ);
    }`,
  side: THREE.DoubleSide,
  toneMapped: false,
});

/** Flat surface colour of a material; alpha 0 marks surfaces left unfiltered (mirrors). */
function albedoMaterial(m: THREE.MeshStandardMaterial): THREE.ShaderMaterial {
  const mirror = m.metalness > 0.9 && m.roughness < 0.1;
  if (m.map) m.map.updateMatrix();
  return new THREE.ShaderMaterial({
    uniforms: {
      col: { value: m.color ? m.color.clone() : new THREE.Color(1, 1, 1) },
      map: { value: m.map ?? null },
      uvT: { value: m.map ? m.map.matrix : new THREE.Matrix3() },
      flag: { value: mirror ? 0 : 1 },
    },
    defines: m.map ? { HAS_MAP: "" } : {},
    vertexColors: !!m.vertexColors,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform mat3 uvT;
      varying vec2 vUv;
      varying vec3 vCol;
      void main() {
        vUv = (uvT * vec3(uv, 1.0)).xy;
        #ifdef USE_COLOR
          vCol = color.rgb;
        #else
          vCol = vec3(1.0);
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 col;
      uniform sampler2D map;
      uniform float flag;
      varying vec2 vUv;
      varying vec3 vCol;
      void main() {
        vec3 c = col * vCol;
        #ifdef HAS_MAP
          c *= texture2D(map, vUv).rgb;
        #endif
        gl_FragColor = vec4(c, flag);
      }`,
    toneMapped: false,
  });
}

/** Float render target; `geometry` targets get a depth buffer, and `samples` MSAA (half float, which multisamples everywhere). */
const float = (w: number, h: number, geometry = false, samples = 0) =>
  new THREE.WebGLRenderTarget(w, h, {
    type: samples > 0 ? THREE.HalfFloatType : THREE.FloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    depthBuffer: geometry,
    samples,
  });

export interface DenoiseOptions {
  /** À-trous steps (each doubles the reach: 5 → 1, 2, 4, 8, 16 px). 0 = no filtering. */
  iterations: number;
  /** White balance multipliers (linear RGB). */
  wb: [number, number, number];
  /** Meshes hidden from the guide buffers: glass, so the filter sees what is behind it. */
  hide: (m: THREE.Mesh) => boolean;
}

export class Denoiser {
  private quad = new FullScreenQuad(copy);
  private half: THREE.WebGLRenderTarget | null = null;
  private albedo: THREE.WebGLRenderTarget | null = null;
  private nd: THREE.WebGLRenderTarget | null = null;
  private ping: THREE.WebGLRenderTarget[] = [];
  private albedoMats = new Map<string, THREE.ShaderMaterial>();

  constructor(private readonly renderer: THREE.WebGLRenderer) {}

  private size(w: number, h: number) {
    if (this.half && this.half.width === w && this.half.height === h) return;
    for (const t of [this.half, this.albedo, this.nd, ...this.ping]) t?.dispose();
    this.half = float(w, h);
    this.albedo = float(w, h, true, 4);
    // depth needs full float precision; half-float steps would read as edges
    this.nd = float(w, h, true);
    this.ping = [float(w, h), float(w, h)];
  }

  private pass(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.quad.render(this.renderer);
  }

  /** Keep the running mean at half the samples (its difference from the final mean is the noise estimate). */
  keepHalf(mean: THREE.Texture, w: number, h: number) {
    this.size(w, h);
    copy.uniforms.tSrc.value = mean;
    this.pass(copy, this.half);
    this.renderer.setRenderTarget(null);
  }

  /** Albedo, normal and depth from the same camera, multisampled like the traced image. */
  private guides(scene: THREE.Scene, camera: THREE.Camera, hide: (m: THREE.Mesh) => boolean) {
    const r = this.renderer;
    const bg = scene.background;
    const tm = r.toneMapping;
    scene.background = null;
    r.toneMapping = THREE.NoToneMapping;
    r.setClearColor(0x000000, 0);
    const swapped: [THREE.Mesh, THREE.Material | THREE.Material[]][] = [];
    const hidden: THREE.Mesh[] = [];
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || !mesh.visible) return;
      if (hide(mesh)) {
        mesh.visible = false;
        hidden.push(mesh);
        return;
      }
      const src = mesh.material as THREE.MeshStandardMaterial;
      let a = this.albedoMats.get(src.uuid);
      if (!a) {
        a = albedoMaterial(src);
        this.albedoMats.set(src.uuid, a);
      }
      swapped.push([mesh, mesh.material]);
      mesh.material = a;
    });
    r.setRenderTarget(this.albedo);
    r.clear();
    r.render(scene, camera);
    for (const [mesh, m] of swapped) mesh.material = m;

    scene.overrideMaterial = normalDepth;
    r.setRenderTarget(this.nd);
    r.clear();
    r.render(scene, camera);
    scene.overrideMaterial = null;

    for (const m of hidden) m.visible = true;
    scene.background = bg;
    r.toneMapping = tm;
    r.setRenderTarget(null);
  }

  /** Filter the traced mean and draw the finished, tone-mapped image to the canvas. */
  finish(mean: THREE.Texture, scene: THREE.Scene, camera: THREE.Camera, w: number, h: number, o: DenoiseOptions) {
    this.size(w, h);
    this.guides(scene, camera, o.hide);
    const alb = this.albedo!.texture;
    let light: THREE.Texture = mean;
    if (o.iterations > 0) {
      demodulate.uniforms.tMean.value = mean;
      demodulate.uniforms.tHalf.value = this.half!.texture;
      demodulate.uniforms.tAlb.value = alb;
      demodulate.uniforms.texel.value.set(1 / w, 1 / h);
      this.pass(demodulate, this.ping[0]);
      atrous.uniforms.tND.value = this.nd!.texture;
      atrous.uniforms.tAlb.value = alb;
      atrous.uniforms.texel.value.set(1 / w, 1 / h);
      let src = 0;
      for (let i = 0; i < o.iterations; i++) {
        atrous.uniforms.tIn.value = this.ping[src].texture;
        atrous.uniforms.step.value = 1 << i;
        this.pass(atrous, this.ping[1 - src]);
        src = 1 - src;
      }
      light = this.ping[src].texture;
    }
    compose.uniforms.tLight.value = light;
    compose.uniforms.tMean.value = mean;
    compose.uniforms.tAlb.value = alb;
    compose.uniforms.filtered.value = o.iterations > 0 ? 1 : 0;
    compose.uniforms.wb.value.set(...o.wb);
    this.pass(compose, null);
  }
}
