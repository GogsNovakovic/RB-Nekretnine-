/*
 * RB Residences homepage. Renders from window.SITE_DATA (js/data.js) with the shared
 * helpers and page parts in js/common.js (window.RB).
 * Plain script, no modules or fetches of local files, so the page also opens from disk.
 */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  var RB = window.RB;
  var doc = document;
  var root = doc.documentElement;
  var splashCtl = window.__splash || { release: function () {} };
  clearTimeout(splashCtl.failsafe);

  /* ------------------------------------------------------------ helpers */
  var $, $$, clamp, mq, svgEl, icon, STATUS, byId, levelOf, hrefOf, priceHTML, priceText, points, pointsAttr, centroid;
  if (RB) {
    $ = RB.$; $$ = RB.$$; clamp = RB.clamp; mq = RB.mq; svgEl = RB.svgEl; icon = RB.icon;
    STATUS = RB.STATUS; byId = RB.byId; levelOf = RB.levelOf; hrefOf = RB.hrefOf;
    priceHTML = RB.priceHTML; priceText = RB.priceText; points = RB.points; pointsAttr = RB.pointsAttr; centroid = RB.centroid;
  } else {
    $ = function (s, c) { return (c || doc).querySelector(s); };
  }
  var reducedMotion = root.classList.contains("reduced-motion");
  var saveData = root.classList.contains("save-data");

  /* Convex hull, used to grow the hit area of a balcony upwards. */
  var hull = RB ? RB.hull : null;

  /* Elements the splash covers: kept out of the tab order while it is up. */
  var pageParts = [$("#site-header"), $("main"), $(".site-footer")];
  var setInert = function (on) { pageParts.forEach(function (el) { if (el) el.inert = on; }); };

  var emergencyRelease = function () {
    splashCtl.release();
    setInert(false);
    root.classList.add("is-ready", "splash-gone");
    var h = $(".hero"); if (h) h.classList.add("is-revealed");
  };

  if (!D || !RB) { emergencyRelease(); return; }

  try {
    init();
  } catch (err) {
    console.warn("RB Residences: the page script stopped early.", err);
    emergencyRelease();
  }

  function init() {
    RB.bindData();
    var reveal = initReveal();
    var heroCtl = initHero(reveal);
    RB.initHeader();
    initPicker();
    initCards();
    RB.initForm();
    initScroll(reveal);
    initSplash(heroCtl);
  }

  /* ============================================================= splash */
  function initSplash(heroCtl) {
    var splash = $("#splash");
    var fill = $(".splash__fill");
    var pct = $(".splash__pct");
    var photo = $(".reveal__photo");
    var W = { fonts: 15, video: 60, image: 25 };
    var t0 = performance.now();
    var shown = 0;
    var done = false;
    setInert(true);

    var fontsDone = function () { heroCtl.progress.fonts = 1; };
    if (doc.fonts && doc.fonts.load) {
      Promise.all([doc.fonts.load('600 1em "Rosario"'), doc.fonts.load('500 1em "Montserrat"')])
        .then(function () { return doc.fonts.ready; })
        .then(fontsDone, fontsDone);
    } else fontsDone();

    var imageDone = function () { heroCtl.progress.image = 1; };
    if (!photo || (photo.complete && photo.naturalWidth)) imageDone();
    else { photo.addEventListener("load", imageDone, { once: true }); photo.addEventListener("error", imageDone, { once: true }); }

    var real = function () {
      var p = heroCtl.progress;
      return W.fonts * p.fonts + W.video * p.video + W.image * p.image;
    };

    var tick = function (now) {
      var elapsed = now - t0;
      var target = elapsed >= 7000 ? 100 : real(); // never wait longer than 7 s
      shown += (target - shown) * 0.085;
      if (target - shown < 0.25) shown = target;
      var v = Math.round(shown);
      fill.style.transform = "scaleX(" + (shown / 100).toFixed(4) + ")";
      pct.textContent = v + "%";
      splash.setAttribute("aria-valuenow", String(v));
      if (shown >= 100 && elapsed >= 1600) return leave();
      requestAnimationFrame(tick);
    };

    var leave = function () {
      if (done) return;
      done = true;
      heroCtl.beforeReveal();
      splash.classList.add("is-leaving");
      root.classList.add("is-ready");
      splashCtl.release();
      setInert(false);
      var gone = function () { root.classList.add("splash-gone"); };
      splash.addEventListener("transitionend", gone, { once: true });
      setTimeout(gone, 1400);
      heroCtl.afterSplash();
    };

    requestAnimationFrame(tick);
  }

  /* =============================================================== hero */
  function initHero(reveal) {
    var hero = $(".hero");
    var media = $(".hero__media");
    var video = $(".hero__video");
    var useVideo = !!video && !reducedMotion && !saveData;
    var progress = { fonts: 0, video: useVideo ? 0 : 1, image: 0 };
    var splashDone = false;
    var revealed = false;
    var blocked = false;
    var heroVisible = true;
    var seenVisibility = false;
    var textTimer = 0;

    var revealText = function () {
      if (revealed) return;
      revealed = true;
      clearTimeout(textTimer);
      hero.classList.add("is-revealed");
      // the 3D bundle follows 2.5 s after the hero text, unless a scroll asked for it earlier
      setTimeout(reveal.load, 2500);
    };
    var scheduleText = function (ms) {
      if (revealed) return;
      clearTimeout(textTimer);
      textTimer = setTimeout(revealText, ms);
    };

    var onPlayError = function (err) {
      if (err && err.name === "AbortError") return; // interrupted by pause(); not a refusal
      blocked = true;
      progress.video = 1;
      if (splashDone) revealText();
      // iOS Low Power Mode and similar: keep the poster, try again on the first touch or click
      doc.addEventListener("pointerdown", function () {
        blocked = false;
        if (heroVisible) play();
      }, { once: true, passive: true });
    };
    var play = function () {
      var p = video.play();
      if (p && p.catch) p.catch(onPlayError);
    };

    var updateBuffer = function () {
      if (video.readyState >= 3) { progress.video = 1; return; }
      var b = video.buffered;
      if (b.length && video.duration) {
        var f = b.end(b.length - 1) / Math.min(video.duration, 3);
        progress.video = Math.max(progress.video, Math.min(0.95, f));
      }
    };

    if (useVideo) {
      var portrait = mq("(max-aspect-ratio: 1/1)").matches;
      video.muted = true;
      video.defaultMuted = true;
      video.preload = "auto";
      video.src = "assets/video/" + (portrait ? "hero-mobile.mp4" : "hero-desktop.mp4");
      ["progress", "loadeddata", "canplay", "canplaythrough"].forEach(function (t) { video.addEventListener(t, updateBuffer); });
      video.addEventListener("playing", function () {
        progress.video = 1;
        media.classList.add("is-playing");
        if (splashDone && !revealed) scheduleText(1500);
      });
      // iOS only buffers once play() has been called, so start straight away, behind the splash
      play();
    } else if (video) {
      video.remove();
    }

    // pause while the hero is off screen
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      if (!seenVisibility) {
        seenVisibility = true;
        if (!heroVisible) progress.video = 1; // reload further down: no need to wait for the video
      }
      if (!useVideo) return;
      if (heroVisible) { if (!blocked) play(); }
      else video.pause();
    }).observe(hero);

    return {
      progress: progress,
      beforeReveal: function () {
        if (useVideo) { try { video.currentTime = 0; } catch (e) { /* not seekable yet */ } }
      },
      afterSplash: function () {
        splashDone = true;
        if (reducedMotion || !useVideo || blocked) return revealText();
        if (!video.paused && video.readyState >= 3) scheduleText(1500);
        // fallback if playback never starts
        setTimeout(revealText, 4000);
      },
    };
  }

  /* ===================================================== building reveal */
  function initReveal() {
    var section = $("#building");
    var stage = $(".reveal__stage");
    var host = $(".reveal__viewer");
    var title = $("#reveal-title");
    var status = $(".reveal__status");
    var V = D.viewer || {};
    var state = "idle"; // idle | loading | ready | failed
    var viewer = null;
    var unlocked = false;
    var orbited = false;
    var isStatic = false;
    var extra = 1;
    var lastStatus = "";

    var setStatus = function (text) {
      if (text === lastStatus) return;
      lastStatus = text;
      status.textContent = text;
    };
    var goStatic = function () {
      isStatic = true;
      section.classList.add("is-static");
      stage.classList.remove("is-unlocked", "is-waiting");
      stage.style.setProperty("--p", "0");
      stage.style.setProperty("--wipe", "0px");
      title.textContent = "The building";
      setStatus("");
    };
    var fail = function (reason) {
      if (state === "failed") return;
      state = "failed";
      console.warn("RB Residences: 3D viewer unavailable (" + reason + "); showing the photograph instead.");
      if (viewer) { try { viewer.dispose(); } catch (e) { /* already gone */ } viewer = null; }
      goStatic();
    };

    if (!RB.hasWebGL2()) goStatic();

    var mount = function () {
      if (!window.BuildingViewer || !window.BuildingViewer.mountViewer) return fail("script");
      try {
        viewer = window.BuildingViewer.mountViewer(host, {
          view: V.view,
          fitMargin: V.fitMargin,
          viewShift: V.viewShift,
          interactive: false,
          wheelZoom: false,
          touchAction: "pan-y",
          onReady: function () { if (state === "loading") { state = "ready"; update(); } },
          onError: function (reason) { fail(reason); },
        });
        viewer.canvas.addEventListener("pointerdown", function () { stage.classList.add("hint-done"); }, { once: true });
      } catch (err) {
        fail(err && err.message ? err.message : "mount");
      }
    };

    var load = function () {
      if (state !== "idle" || isStatic) return;
      state = "loading";
      var s = doc.createElement("script");
      s.src = V.script || "js/viewer.js";
      s.async = true;
      // first the pre-rendered textures (downloaded and decoded off the main thread), then the
      // model, which still takes a moment of main-thread time: between frames, not mid-scroll
      s.onload = function () {
        var BV = window.BuildingViewer;
        var textures = BV && BV.preload ? BV.preload("building", { textureBase: V.textures }) : Promise.resolve();
        textures.then(function () {
          if (window.requestIdleCallback) window.requestIdleCallback(mount, { timeout: 1200 });
          else setTimeout(mount, 60);
        });
      };
      s.onerror = function () { fail("script"); };
      doc.head.appendChild(s);
    };

    var plate = $(".reveal__plate");
    var photoH = 0;
    var wipe = -1;
    var measure = function () {
      extra = Math.max(1, section.offsetHeight - stage.offsetHeight);
      photoH = plate ? plate.offsetHeight : 0;
      wipe = -1;
    };

    var unlock = function () {
      unlocked = true;
      stage.classList.add("is-unlocked");
      viewer.setInteractive(true);
      var o = V.orbit || {};
      // portrait: hint and button sit outside the picture band, so a small step back is enough
      var far = mq("(max-aspect-ratio: 1/1)").matches ? o.distancePortrait || 1.12
        : stage.clientHeight < 520 ? o.distanceShortScreen || 1.5 : o.distance || 1.24;
      // first time: a slow turn shows the model is 3D; every time: step back to clear room for the controls
      if (!orbited) { orbited = true; viewer.orbitBy(o.degrees || -24, o.durationMs || 2200, far); }
      else viewer.orbitBy(0, 900, far);
    };
    var lock = function () {
      unlocked = false;
      stage.classList.remove("is-unlocked");
      viewer.setInteractive(false);
      viewer.reset();
    };

    var update = function () {
      if (isStatic) return;
      var top = section.getBoundingClientRect().top;
      var p = clamp(-top / (extra * 0.64), 0, 1);
      var ready = state === "ready";
      var pe = ready ? p : 0;
      stage.style.setProperty("--p", pe.toFixed(4));
      // the photo wipe (styles.css, .reveal__wipe), in whole pixels so the photo stays sharp
      var w = Math.round(pe * 1.24 * photoH);
      if (w !== wipe) { wipe = w; stage.style.setProperty("--wipe", w + "px"); }
      stage.classList.toggle("is-waiting", !ready && p > 0.02);
      setStatus(!ready && p > 0.02 ? "Loading the 3D model…" : "");
      if (!ready) return;
      if (p >= 1 && !unlocked) unlock();
      else if (p < 1 && unlocked) lock();
    };

    measure();
    return { load: load, update: update, measure: measure };
  }

  /* ==================================================== residence picker */
  function initPicker() {
    var svg = $(".picker__svg");
    var card = $("#res-card");
    var stage = $(".picker__stage");
    var frame = $(".picker__frame");
    var leader = $(".picker__leader");
    var line = $(".picker__leader-line");
    var dot = $(".picker__leader-dot");
    var wide = mq("(min-width: 1200px) and (min-aspect-ratio: 8/5), (min-width: 1400px) and (min-aspect-ratio: 3/2)");
    var spots = {};
    var markers = [];
    var selected = null;
    var scale = 1;

    D.residences.forEach(function (r) {
      var pts = points(r.shape);
      // floors above the garden: the hit area also covers the glazing behind the balcony
      var hit = r.floor >= 1 ? hull(pts.concat(pts.map(function (p) { return [p[0], p[1] - 60]; }))) : pts;
      var c = centroid(pts);
      var a = svgEl("a", {
        class: "hotspot hotspot--" + r.status,
        href: hrefOf(r),
        "aria-label": "Residence " + r.id + ", " + levelOf(r) + ", " + r.type + ", " + STATUS[r.status].toLowerCase() + ", " + priceText(r),
        "data-id": r.id,
      });
      a.appendChild(svgEl("polygon", { class: "hotspot__hit", points: pointsAttr(hit) }));
      a.appendChild(svgEl("polygon", { class: "hotspot__shape", points: pointsAttr(pts) }));
      var g = svgEl("g", { class: "hotspot__marker", transform: "translate(" + c[0].toFixed(1) + " " + c[1].toFixed(1) + ")" });
      var ring = svgEl("circle", { class: "hotspot__ring", r: "11", cx: "0", cy: "0" });
      var d = svgEl("circle", { class: "hotspot__dot", r: "4.5", cx: "0", cy: "0" });
      g.appendChild(ring); g.appendChild(d);
      a.appendChild(g);
      svg.appendChild(a);
      spots[r.id] = { el: a, pts: pts };
      markers.push({ ring: ring, dot: d });
    });

    /* card: built once, then updated in place so focus inside it is never lost */
    // `short`: the label in the phone card's one-row facts (styles.css)
    var fact = function (k, ic, label, short) {
      var dt = short ? '<span class="facts__long">' + label + '</span><span class="facts__short">' + short + "</span>" : label;
      return "<div>" + icon(ic) + "<dt>" + dt + '</dt><dd data-k="' + k + '"></dd></div>';
    };
    card.innerHTML =
      '<div class="res-card__top"><span class="status" data-k="status"></span><span class="res-card__floor" data-k="floor"></span></div>' +
      '<h3 class="res-card__name" data-k="name"></h3>' +
      '<p class="res-card__type" data-k="type"></p>' +
      '<dl class="facts">' +
      fact("interior", "area", "Interior") + fact("terrace", "terrace", '<span data-k="terraceLabel">Terrace</span>') +
      fact("bedrooms", "bed", "Bedrooms", "Beds") + fact("bathrooms", "bath", "Bathrooms", "Baths") +
      fact("orientation", "compass", "Orientation") + fact("view", "view", "View") +
      "</dl>" +
      '<p class="res-card__price" data-k="price"></p>' +
      '<div class="res-card__actions">' +
      '<a class="btn btn--gold btn--block res-card__view" data-k="link" href="#">View residence' + icon("arrow") + "</a>" +
      // the short label is for the compact card (styles.css)
      '<a class="text-link res-card__ask" href="#contact" data-k="ask"><span class="res-card__ask-long">Ask about this residence</span><span class="res-card__ask-short">Enquire</span></a>' +
      "</div>";
    card.hidden = false;
    var K = {};
    $$("[data-k]", card).forEach(function (el) { K[el.getAttribute("data-k")] = el; });

    var fill = function (r) {
      K.status.className = "status status--" + r.status;
      K.status.textContent = STATUS[r.status];
      K.floor.textContent = levelOf(r);
      K.name.textContent = "Residence " + r.id;
      K.type.textContent = r.type;
      K.interior.textContent = r.interior + " m²";
      // "Outdoor" (terrace and garden) as on the availability cards: short enough for the phone card's narrow columns
      K.terraceLabel.textContent = r.floor === 0 ? "Outdoor" : "Terrace";
      K.terrace.textContent = r.terrace + " m²";
      K.bedrooms.textContent = String(r.bedrooms);
      K.bathrooms.textContent = String(r.bathrooms);
      K.orientation.textContent = r.orientation;
      K.view.textContent = r.view;
      K.price.innerHTML = priceHTML(r);
      K.link.href = hrefOf(r);
      K.link.setAttribute("aria-label", "View residence " + r.id);
      K.ask.hidden = r.status === "sold";
      K.ask.setAttribute("data-ask", r.id);
    };

    var select = function (id, animate) {
      if (!byId[id] || id === selected) return;
      selected = id;
      Object.keys(spots).forEach(function (k) { spots[k].el.classList.toggle("is-selected", k === id); });
      fill(byId[id]);
      drawLeader(animate !== false);
    };

    /* leader line (wide layout): from the selected balcony's left end to the card's right edge */
    var drawLeader = function (animate) {
      if (!wide.matches || !selected) { line.setAttribute("d", ""); dot.style.display = "none"; return; }
      var m = svg.getScreenCTM();
      if (!m) return;
      var pts = spots[selected].pts;
      var xs = pts.map(function (p) { return p[0]; });
      var ys = pts.map(function (p) { return p[1]; });
      var pt = svg.createSVGPoint();
      pt.x = Math.min.apply(null, xs);
      pt.y = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
      var sp = pt.matrixTransform(m);
      var sr = stage.getBoundingClientRect();
      var cr = card.getBoundingClientRect();
      var sx = sp.x - sr.left, sy = sp.y - sr.top;
      var cx = cr.right - sr.left;
      var ty = clamp(sy, cr.top - sr.top + 28, cr.bottom - sr.top - 28);
      var d;
      if (Math.abs(ty - sy) < 0.5) d = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + "H" + cx.toFixed(1);
      else {
        var knee = cx + Math.min(56, Math.max(16, (sx - cx) * 0.4));
        d = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + "H" + knee.toFixed(1) + "L" + cx.toFixed(1) + "," + ty.toFixed(1);
      }
      line.setAttribute("d", d);
      dot.style.display = "";
      dot.setAttribute("cx", sx.toFixed(1));
      dot.setAttribute("cy", sy.toFixed(1));
      if (animate && !reducedMotion) {
        var len = line.getTotalLength();
        line.style.transition = "none";
        line.style.strokeDasharray = len + " " + len;
        line.style.strokeDashoffset = String(len);
        line.getBoundingClientRect();
        line.style.transition = "stroke-dashoffset 0.6s cubic-bezier(0.22, 0.61, 0.36, 1)";
        line.style.strokeDashoffset = "0";
      } else {
        // a redraw (resize, card reflow) keeps any draw-in that is still running
        var l = line.getTotalLength();
        line.style.strokeDasharray = l + " " + l;
      }
    };

    /* keep strokes and markers a constant size on screen */
    var rescale = function () {
      var m = svg.getScreenCTM();
      if (!m || !m.a) return;
      scale = m.a;
      var u = 1 / scale;
      svg.style.setProperty("--u", u.toFixed(5));
      markers.forEach(function (mk) {
        mk.ring.setAttribute("r", (11 * u).toFixed(2));
        mk.dot.setAttribute("r", (4.5 * u).toFixed(2));
      });
      drawLeader(false);
    };
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(rescale);
      ro.observe(frame);
      ro.observe(card);
    }
    window.addEventListener("resize", rescale);
    if (wide.addEventListener) wide.addEventListener("change", rescale);

    /* interaction: hover selects (mouse), focus selects (keyboard), first tap selects / second tap opens (touch) */
    var press = null;
    var spotOf = function (e) { var a = e.target.closest && e.target.closest(".hotspot"); return a && svg.contains(a) ? a : null; };
    svg.addEventListener("pointerover", function (e) {
      var a = spotOf(e);
      if (a && e.pointerType === "mouse") select(a.getAttribute("data-id"));
    });
    svg.addEventListener("pointerdown", function (e) {
      var a = spotOf(e);
      if (!a) return;
      var id = a.getAttribute("data-id");
      // recorded now, because focus (which selects) fires before click
      press = { id: id, type: e.pointerType, wasSelected: id === selected, t: performance.now() };
    });
    svg.addEventListener("focusin", function (e) {
      var a = spotOf(e);
      if (a) select(a.getAttribute("data-id"));
    });
    svg.addEventListener("click", function (e) {
      var a = spotOf(e);
      if (!a) return;
      var id = a.getAttribute("data-id");
      var p = press;
      press = null;
      var touchLike = p && p.id === id && p.type !== "mouse" && performance.now() - p.t < 1500;
      if (touchLike && !p.wasSelected) {
        e.preventDefault();
        select(id);
      }
    });

    /* "Ask about this residence": preselect it in the form */
    card.addEventListener("click", function (e) {
      var ask = e.target.closest("[data-ask]");
      if (!ask) return;
      var sel = $("#f-residence");
      if (sel) sel.value = ask.getAttribute("data-ask");
    });

    select(D.defaultResidence && byId[D.defaultResidence] ? D.defaultResidence : D.residences[0].id, false);
    requestAnimationFrame(rescale);
  }

  /* ===================================================== six residences */
  function initCards() {
    var list = $("#avail-list");
    var photo = $(".reveal__photo");
    if (!list) return;
    var cards = RB.renderCards(list, D.featured || []);
    // the crop is the building picture the page has already loaded: no extra download
    var apply = function () {
      var src = photo && (photo.currentSrc || photo.src);
      if (src) cards.setPhoto(src);
    };
    if (photo && photo.currentSrc) apply();
    else if (photo) photo.addEventListener("load", apply, { once: true });
  }

  /* ==================================================== scroll + resize */
  function initScroll(reveal) {
    var links = $$(".site-nav__list a");
    var targets = links.map(function (a) { return doc.querySelector(a.getAttribute("href")); });
    var surface = RB.headerSurface();
    var ticking = false;
    var scrolled = false;
    var current = -1;

    var frame = function () {
      ticking = false;
      reveal.update();

      // the section in view is marked in the navigation
      var probe = window.innerHeight * 0.4;
      var active = -1;
      targets.forEach(function (s, i) {
        if (!s) return;
        var r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) active = i;
      });
      if (active !== current) {
        current = active;
        links.forEach(function (a, i) {
          if (i === active) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      }

      // denser glass while the header is over a light section
      surface();
    };

    window.addEventListener("scroll", function () {
      if (!scrolled) { scrolled = true; reveal.load(); }
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }, { passive: true });
    window.addEventListener("resize", function () { reveal.measure(); frame(); });
    frame();
  }
})();
