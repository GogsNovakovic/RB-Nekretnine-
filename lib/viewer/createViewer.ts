import * as THREE from "three";
import { createMaterials } from "../building/materials";
import { Constraints, attachDoubleTap, attachKeyboard, createControls } from "./controls";
import { createEnvironment, createGround, createLights, direction, sunDirection } from "./environment";
import { Fit, collectFitPoints, fitToView, modelBounds } from "./framing";
import { MODELS, ModelDef } from "./models";
import { MatchCamera } from "./views";

export interface ViewerStats {
  drawCalls: number;
  triangles: number;
  meshes: number;
  pixelRatio: number;
  shadowMapSize: number;
  buildMs: number;
  /** Mean frame interval (ms) over the most recent continuous interaction, if any. */
  frameMs: number | null;
}

export interface Viewer {
  canvas: HTMLCanvasElement;
  /** Animate back to the fitted opening view. */
  reset(animate?: boolean): void;
  /** Animate to a preset (see the model's `views`) or explicit angles, fitted to the viewport. */
  setView(view: string | ViewAngles, animate?: boolean): void;
  /** Enable or disable the controls; a locked canvas ignores the pointer and leaves the tab order. */
  setInteractive(on: boolean): void;
  /** Ease the camera `degrees` around the model over `durationMs`, multiplying its distance by `distanceFactor`. A pointer press cancels it. */
  orbitBy(degrees: number, durationMs: number, distanceFactor?: number): void;
  /** Ease the camera towards (factor < 1) or away from (factor > 1) the target, within the zoom limits. */
  zoomBy(factor: number): void;
  /** Show or hide the labels passed in `options.labels`. */
  setLabels(on: boolean): void;
  stats(): ViewerStats;
  dispose(): void;
}

/** Explicit opening view, in degrees (see config.ts for the axes). `fov` is the vertical field of view. */
export interface ViewAngles {
  azimuth: number;
  elevation: number;
  fov?: number;
}

/** A text label pinned to a point of the model (model coordinates; for the apartment, plan metres). */
export interface ViewerLabel {
  text: string;
  detail?: string;
  position: [number, number, number];
  /** Small room: hidden while the model is small on screen (the layer has class "is-compact"). */
  minor?: boolean;
}

export interface ViewerOptions {
  /** Which model to show: "building" (default) or "apartment". */
  model?: string | null;
  /** Reference-matching validation camera (img1, img2, img3, img5): fixed camera, no controls. Building only. */
  match?: string | null;
  /** Opening direction preset from the model's views (default "start"). */
  initialView?: string | null;
  /** Opening view: a preset name or explicit angles. Takes precedence over `initialView`. */
  view?: string | ViewAngles | null;
  /** Fraction of the frame the fitted model may fill (default 1 − config.margin). */
  fitMargin?: number;
  /** Moves the rendered picture by these fractions of the canvas size; positive is right and down. */
  viewShift?: [number, number];
  /** Start with the controls enabled (default true). */
  interactive?: boolean;
  /** false: the mouse wheel scrolls the page and only zooms with Ctrl / Cmd held (trackpad pinch). Default true. */
  wheelZoom?: boolean;
  /** CSS touch-action for the canvas, applied after the controls set their own (default "none"). */
  touchAction?: string;
  /** Labels drawn over the canvas as HTML (class "viewer-label"); hidden while a wall is in front of them. */
  labels?: ViewerLabel[];
  onReady?: () => void;
  onError?: (reason: "webgl" | "build" | "context-lost") => void;
  /** First user interaction (used to fade the gesture hint). */
  onInteract?: () => void;
  /**
   * Check every shader for compile errors (default true). Each check waits for the GPU to finish
   * building that shader, which blocks the page; the website bundle turns it off.
   */
  checkShaderErrors?: boolean;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const TONE: Record<string, THREE.ToneMapping> = {
  neutral: THREE.NeutralToneMapping,
  agx: THREE.AgXToneMapping,
  aces: THREE.ACESFilmicToneMapping,
};

export function createViewer(container: HTMLElement, opts: ViewerOptions = {}): Viewer | null {
  const model: ModelDef = MODELS[opts.model ?? "building"] ?? MODELS.building;
  const CFG = model.config;
  const R = CFG.render;
  const match: MatchCamera | undefined = opts.match && model.match ? model.match[opts.match] : undefined;
  const touch = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
  const maxDpr = touch ? R.maxPixelRatioTouch : R.maxPixelRatio;
  const shadowMapSize = touch ? R.shadowMapSizeTouch : R.shadowMapSize;

  let renderer: THREE.WebGLRenderer;
  try {
    // alpha: the canvas is transparent so the page behind it is the background
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (err) {
    console.error(err);
    opts.onError?.("webgl");
    return null;
  }
  let pixelRatio = Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);
  renderer.debug.checkShaderErrors = opts.checkShaderErrors !== false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = TONE[R.toneMapping];
  renderer.toneMappingExposure = R.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Static scene: shadows are rendered once and again only if the scene changes.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const canvas = renderer.domElement;
  canvas.style.display = "block";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.touchAction = "none";
  canvas.style.outline = "none";
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "application");
  canvas.setAttribute("aria-roledescription", "3D viewer");
  canvas.setAttribute("aria-label", model.ariaLabel);
  container.appendChild(canvas);

  /* ------------------------------------------------------------ scene */
  const scene = new THREE.Scene();
  let root: THREE.Group;
  let occluders: THREE.Box3[] = [];
  const sunDir = sunDirection(CFG.lighting);
  const t0 = performance.now();
  try {
    scene.environment = createEnvironment(renderer, sunDir);
    scene.environmentIntensity = CFG.lighting.environmentIntensity;
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const built = model.build(createMaterials(aniso, model.palette));
    root = built.group;
    occluders = built.occluders ?? [];
  } catch (err) {
    console.error(err);
    renderer.dispose();
    canvas.remove();
    opts.onError?.("build");
    return null;
  }
  const buildMs = performance.now() - t0;
  scene.add(root);
  root.updateMatrixWorld(true);
  occluders = occluders.map((b) => b.clone().applyMatrix4(root.matrixWorld));
  const bounds = modelBounds(root);
  scene.add(createGround(model.footprint(), CFG.ground));
  const { sun, hemi, bounce } = createLights(bounds, shadowMapSize, CFG.lighting);
  scene.add(sun, sun.target, hemi, bounce, bounce.target);
  const fitPoints = collectFitPoints(root, model.fitCell);

  /* ----------------------------------------------------------- camera */
  const camera = new THREE.PerspectiveCamera(CFG.lens.fov, 1, CFG.lens.near, CFG.lens.far);
  // Must be registered before OrbitControls adds its own wheel listener, so it runs first and can stop it.
  const onWheelCapture = (e: WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation();
  };
  if (opts.wheelZoom === false) canvas.addEventListener("wheel", onWheelCapture, { capture: true, passive: true });
  const controls = createControls(camera, canvas, CFG.controls);
  // OrbitControls has just set touch-action: none; override it only after that.
  if (opts.touchAction) canvas.style.touchAction = opts.touchAction;
  const limits = new Constraints(controls, model.keepOut(CFG.controls.wallClearance), bounds, CFG.controls);
  if (match) controls.enabled = false;

  const resolveView = (v: string | ViewAngles | null | undefined): ViewAngles => {
    if (v && typeof v === "object") return v;
    return model.views[v ?? "start"] ?? model.views.start;
  };
  const viewSpec = resolveView(opts.view ?? opts.initialView);
  const fixedFov = typeof viewSpec.fov === "number" ? viewSpec.fov : null;
  const margin = typeof opts.fitMargin === "number" ? 1 - opts.fitMargin : CFG.margin;
  const shift = opts.viewShift ?? [0, 0];
  const startDir = direction(viewSpec.azimuth, viewSpec.elevation);
  /** Direction the view is fitted from while the user has not moved the camera (start view or a chosen preset). */
  let fitDir = startDir.clone();
  const fitFrom = (dir: THREE.Vector3): Fit => fitToView(fitPoints, dir, camera.fov, camera.aspect, margin);

  /** Vertical FOV: the lens on landscape screens, wider on portrait so the horizontal FOV holds. */
  const fovFor = (aspect: number) => {
    if (fixedFov !== null) return fixedFov;
    const minH = THREE.MathUtils.degToRad(CFG.lens.minHorizontalFov);
    const v = 2 * Math.atan(Math.tan(minH / 2) / aspect);
    return Math.max(CFG.lens.fov, THREE.MathUtils.radToDeg(v));
  };

  const applyMatch = (m: MatchCamera, w: number, h: number) => {
    camera.position.set(...m.position);
    if (m.dir && m.focal !== undefined && m.horizon !== undefined) {
      // level camera + vertical lens shift (two-point perspective, as in the renders)
      const f = m.focal * w;
      const fullH = 2 * m.horizon * h;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(fullH / 2 / f));
      camera.aspect = w / fullH;
      camera.setViewOffset(w, fullH, 0, 0, w, h);
      camera.lookAt(m.position[0] + m.dir[0], m.position[1], m.position[2] + m.dir[1]);
    } else {
      camera.clearViewOffset();
      camera.fov = m.fov ?? 40;
      camera.aspect = w / h;
      camera.lookAt(...(m.target ?? [0, 4, 0]));
    }
    camera.updateProjectionMatrix();
  };

  /* ----------------------------------------------------------- labels */
  const labelsLayer = document.createElement("div");
  labelsLayer.className = "viewer-labels";
  labelsLayer.setAttribute("aria-hidden", "true");
  labelsLayer.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;";
  const labels = (opts.labels ?? []).map((l) => {
    const el = document.createElement("div");
    el.className = "viewer-label" + (l.minor ? " viewer-label--minor" : "");
    el.style.cssText = "position:absolute;left:0;top:0;white-space:nowrap;will-change:transform;";
    const name = document.createElement("span");
    name.className = "viewer-label__name";
    name.textContent = l.text;
    el.appendChild(name);
    if (l.detail) {
      const d = document.createElement("span");
      d.className = "viewer-label__detail";
      d.textContent = l.detail;
      el.appendChild(d);
    }
    labelsLayer.appendChild(el);
    return { el, pos: new THREE.Vector3(...l.position).applyMatrix4(root.matrixWorld), shown: true };
  });
  if (labels.length) container.appendChild(labelsLayer);
  let labelsOn = true;
  const ndc = new THREE.Vector3();
  const ray = new THREE.Ray();
  const hit = new THREE.Vector3();
  /** Below this many pixels per metre at the orbit target, labels go compact (names only, minor rooms hidden). */
  const COMPACT_PPM = 48;
  let compact: boolean | null = null;
  const updateLabels = () => {
    if (!labels.length) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    const ppm = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.max(0.1, camera.position.distanceTo(controls.target)));
    const c = ppm < COMPACT_PPM;
    if (c !== compact) {
      compact = c;
      labelsLayer.classList.toggle("is-compact", c);
    }
    for (const L of labels) {
      ndc.copy(L.pos).project(camera);
      let show = labelsOn && ndc.z > -1 && ndc.z < 1 && Math.abs(ndc.x) < 1.05 && Math.abs(ndc.y) < 1.05;
      if (show) {
        // hidden while a wall stands between the camera and the label
        const dist = camera.position.distanceTo(L.pos);
        ray.origin.copy(camera.position);
        ray.direction.subVectors(L.pos, camera.position).normalize();
        for (const b of occluders) {
          if (ray.intersectBox(b, hit) && hit.distanceTo(camera.position) < dist - 0.05) {
            show = false;
            break;
          }
        }
      }
      L.el.style.transform = `translate3d(${((ndc.x + 1) / 2) * w}px, ${((1 - ndc.y) / 2) * h}px, 0) translate(-50%, -50%)`;
      if (show !== L.shown) {
        L.shown = show;
        L.el.classList.toggle("is-hidden", !show);
        L.el.style.opacity = show ? "" : "0";
      }
    }
  };

  /* ----------------------------------------------------- render loop */
  let raf = 0;
  let onScreen = true;
  let disposed = false;
  let ready = false;
  let pristine = true; // no user interaction since load / reset / preset: resizes re-fit the view
  /** Camera move in spherical coordinates around a moving target, so presets swing round the model instead of cutting through it. */
  let tween: { s0: THREE.Spherical; s1: THREE.Spherical; t0: THREE.Vector3; t1: THREE.Vector3; start: number; dur: number } | null = null;
  let orbit: { from: THREE.Spherical; dTheta: number; r1: number; start: number; dur: number } | null = null;
  const tmpSph = new THREE.Spherical();
  const tmpOff = new THREE.Vector3();
  const intervals: number[] = [];
  let lastFrame = 0;
  let lastMean: number | null = null;

  /** False until the shaders are compiled (see the end of createViewer); no frame is drawn before. */
  let compiled = false;
  const requestRender = () => {
    if (raf || disposed || !compiled || !onScreen || document.hidden) return;
    raf = requestAnimationFrame(frame);
  };

  const frame = (now: number) => {
    raf = 0;
    let busy = false;
    if (!match) {
      if (tween) {
        const k = Math.min(1, (now - tween.start) / tween.dur);
        const e = ease(k);
        controls.target.lerpVectors(tween.t0, tween.t1, e);
        tmpSph.set(
          tween.s0.radius + (tween.s1.radius - tween.s0.radius) * e,
          tween.s0.phi + (tween.s1.phi - tween.s0.phi) * e,
          tween.s0.theta + (tween.s1.theta - tween.s0.theta) * e,
        );
        camera.position.copy(controls.target).add(tmpOff.setFromSpherical(tmpSph));
        camera.lookAt(controls.target);
        if (k >= 1) tween = null;
        busy = true;
      }
      if (orbit) {
        const k = Math.min(1, (now - orbit.start) / orbit.dur);
        const e = ease(k);
        tmpSph.set(orbit.from.radius + (orbit.r1 - orbit.from.radius) * e, orbit.from.phi, orbit.from.theta + orbit.dTheta * e);
        camera.position.copy(controls.target).add(tmpOff.setFromSpherical(tmpSph));
        camera.lookAt(controls.target);
        if (k >= 1) orbit = null;
        busy = true;
      }
      limits.beforeUpdate();
      busy = controls.update() || busy;
      busy = limits.afterUpdate() || busy;
    }
    renderer.render(scene, camera);
    updateLabels();
    if (!ready) {
      ready = true;
      container.dataset.ready = "1";
      opts.onReady?.();
    }
    trackFrameRate(now, busy);
    if (busy) requestRender();
  };

  /** Adaptive resolution: while the view is moving, drop the pixel ratio if frames are slow. */
  const trackFrameRate = (now: number, busy: boolean) => {
    if (busy && lastFrame) {
      intervals.push(now - lastFrame);
      if (intervals.length >= 40) {
        const mean = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        lastMean = mean;
        intervals.length = 0;
        if (R.adaptive && mean > 28 && pixelRatio > 1) {
          pixelRatio = Math.max(1, pixelRatio - 0.25);
          renderer.setPixelRatio(pixelRatio);
          resize();
        }
      }
    } else intervals.length = 0;
    lastFrame = busy ? now : 0;
  };

  const goTo = (fit: Fit, dir: THREE.Vector3, animate: boolean) => {
    const p1 = fit.target.clone().addScaledVector(dir, fit.distance);
    const t1 = fit.target.clone();
    limits.setMaxDistance(Math.max(fit.distance * CFG.controls.maxDistanceFactor, CFG.controls.minDistance * 2));
    if (animate) {
      const s0 = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      const s1 = new THREE.Spherical().setFromVector3(p1.clone().sub(t1));
      // turn the short way round
      let dTheta = s1.theta - s0.theta;
      dTheta = THREE.MathUtils.euclideanModulo(dTheta + Math.PI, Math.PI * 2) - Math.PI;
      s1.theta = s0.theta + dTheta;
      tween = { s0, s1, t0: controls.target.clone(), t1, start: performance.now(), dur: CFG.controls.resetMs };
    } else {
      tween = null;
      camera.position.copy(p1);
      controls.target.copy(t1);
      camera.lookAt(t1);
    }
    requestRender();
  };

  const reset = (animate = true) => {
    if (match) return;
    pristine = true;
    orbit = null;
    fitDir = startDir.clone();
    goTo(fitFrom(fitDir), fitDir, animate);
  };

  const setView = (v: string | ViewAngles, animate = true) => {
    if (match) return;
    const a = resolveView(v);
    pristine = true;
    orbit = null;
    fitDir = direction(a.azimuth, a.elevation);
    goTo(fitFrom(fitDir), fitDir, animate);
  };

  const orbitBy = (degrees: number, durationMs: number, distanceFactor = 1) => {
    if (match) return;
    tween = null;
    pristine = false;
    const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    orbit = { from, dTheta: THREE.MathUtils.degToRad(degrees), r1: from.radius * distanceFactor, start: performance.now(), dur: Math.max(1, durationMs) };
    requestRender();
  };

  const zoomBy = (factor: number) => {
    if (match) return;
    const r = camera.position.distanceTo(controls.target);
    const r1 = THREE.MathUtils.clamp(r * factor, controls.minDistance, controls.maxDistance);
    orbitBy(0, 380, r1 / r);
  };

  const setLabels = (on: boolean) => {
    labelsOn = on;
    updateLabels();
  };

  const setInteractive = (on: boolean) => {
    if (match) return;
    controls.enabled = on;
    canvas.style.pointerEvents = on ? "" : "none";
    canvas.tabIndex = on ? 0 : -1;
    if (!on && document.activeElement === canvas) canvas.blur();
  };
  setInteractive(opts.interactive !== false);

  /* ---------------------------------------------------------- resize */
  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    renderer.setSize(w, h, false);
    if (match) {
      applyMatch(match, w, h);
    } else {
      const oldFov = camera.fov;
      camera.aspect = w / h;
      camera.fov = fovFor(camera.aspect);
      if (shift[0] || shift[1]) camera.setViewOffset(w, h, -shift[0] * w, -shift[1] * h, w, h);
      camera.updateProjectionMatrix();
      if (pristine && !tween) {
        goTo(fitFrom(fitDir), fitDir, false);
      } else if (Math.abs(oldFov - camera.fov) > 1e-3) {
        // keep the apparent size when the lens changes (e.g. phone rotated)
        const k = Math.tan(THREE.MathUtils.degToRad(oldFov / 2)) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const off = camera.position.clone().sub(controls.target).multiplyScalar(k);
        camera.position.copy(controls.target).add(off);
      }
    }
    requestRender();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  /* ------------------------------------------------------ listeners */
  const onStart = () => {
    tween = null;
    orbit = null;
    if (pristine) {
      pristine = false;
      opts.onInteract?.();
    }
  };
  controls.addEventListener("start", onStart);
  controls.addEventListener("change", requestRender);
  // A press cancels a scripted orbit even if it never becomes a drag (e.g. a vertical swipe the page takes over).
  const onPointerDown = () => {
    orbit = null;
  };
  canvas.addEventListener("pointerdown", onPointerDown);
  const detachKeys = attachKeyboard(
    canvas,
    controls,
    () => {
      onStart();
      requestRender();
    },
    () => reset(true),
    CFG.controls,
  );
  const detachTap = attachDoubleTap(canvas, () => reset(true));

  const io = new IntersectionObserver((entries) => {
    onScreen = entries.some((e) => e.isIntersecting);
    if (onScreen) requestRender();
  });
  io.observe(container);
  const onVisibility = () => {
    if (!document.hidden) requestRender();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    raf = 0;
    opts.onError?.("context-lost");
  };
  const onRestored = () => {
    renderer.shadowMap.needsUpdate = true;
    ready = false;
    requestRender();
  };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  // Compile the shaders before the first frame, in the background where the browser supports it
  // (KHR_parallel_shader_compile), so the first frame does not hold up the page while they build.
  renderer
    .compileAsync(scene, camera)
    .catch(() => undefined)
    .then(() => {
      compiled = true;
      requestRender();
    });

  return {
    canvas,
    reset,
    setView,
    setInteractive,
    orbitBy,
    zoomBy,
    setLabels,
    stats() {
      let meshes = 0;
      root.traverse((o) => {
        if (o instanceof THREE.Mesh) meshes++;
      });
      return {
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        meshes,
        pixelRatio,
        shadowMapSize,
        buildMs: Math.round(buildMs),
        frameMs: lastMean === null ? null : Math.round(lastMean * 10) / 10,
      };
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      controls.removeEventListener("start", onStart);
      controls.removeEventListener("change", requestRender);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("wheel", onWheelCapture, { capture: true });
      detachKeys();
      detachTap();
      controls.dispose();
      const textures = new Set<THREE.Texture>();
      const materials = new Set<THREE.Material>();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) materials.add(m);
        }
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
      for (const m of materials) {
        for (const v of Object.values(m)) if (v instanceof THREE.Texture) textures.add(v);
        m.dispose();
      }
      textures.forEach((t) => t.dispose());
      scene.environment?.dispose();
      sun.shadow.map?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      labelsLayer.remove();
    },
  };
}
