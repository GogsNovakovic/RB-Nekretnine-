/*
 * RB Residences: single residence page (residence.html?id=1.01). Every balcony and card on
 * the homepage links here. Renders from window.SITE_DATA (js/data.js) with the shared parts
 * in js/common.js (window.RB), and shows the 3D floor plan from js/viewer.js (model "apartment").
 * Plain script, no modules or fetches of local files, so the page also opens from disk.
 */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  var RB = window.RB;
  var doc = document;
  if (!D || !RB) return;

  var $ = RB.$;
  var $$ = RB.$$;
  var esc = RB.esc;
  var icon = RB.icon;
  var STATUS = RB.STATUS;
  var reducedMotion = doc.documentElement.classList.contains("reduced-motion");
  var U = {};
  $$("[data-u]").forEach(function (el) {
    var k = el.getAttribute("data-u");
    (U[k] = U[k] || []).push(el);
  });
  var u = function (k) { return U[k] ? U[k][0] : null; };

  /* ----------------------------------------------------------- which residence */
  var params = new URLSearchParams(location.search);
  var askedFor = params.get("id");
  var list = D.residences || [];
  var r = askedFor ? RB.byId[askedFor] : null;

  RB.bindData();
  RB.initHeader();

  // No id (or one that does not exist): say so and offer the residences, rather than
  // silently showing another home. A server whose "clean URL" redirect drops the query
  // string ends up here too, which makes that misconfiguration visible.
  if (!r) {
    notFound(!askedFor);
    RB.initForm();
    initScroll();
    return;
  }

  // the residence's floor plan type (each stack of residences shares one layout)
  var FP = D.floorPlans || {};
  var plan = (FP.types || {})[r.plan] || null;

  renderUnit();
  initStage();
  initTour();
  renderRooms();
  renderLocator();
  renderMore();
  RB.initForm(r.id);
  initAskLinks();
  initScroll();

  /* ==================================================================== text */
  function lowerFirst(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  function renderUnit() {
    var level = RB.levelOf(r);
    var name = "Residence " + r.id;
    doc.title = name + " · " + r.type + " · " + D.brand.fullName;

    u("level").textContent = level;
    u("title").textContent = name;
    u("type").textContent = r.type;
    var st = u("status");
    st.className = "status status--" + r.status;
    st.textContent = STATUS[r.status];
    st.hidden = false;

    var outdoor = r.floor === 0 ? "terrace and garden" : "terrace";
    u("lead").textContent = "A " + lowerFirst(r.type) + " on the " + lowerFirst(level) + ", facing " + lowerFirst(r.orientation) +
      ", with " + r.interior + " m² of interior space and a " + r.terrace + " m² " + outdoor + ".";

    var fact = function (ic, label, value) {
      return "<div>" + icon(ic) + "<dt>" + label + "</dt><dd>" + esc(value) + "</dd></div>";
    };
    u("facts").innerHTML =
      fact("area", "Interior", r.interior + " m²") +
      fact("terrace", r.floor === 0 ? "Terrace & garden" : "Terrace", r.terrace + " m²") +
      fact("bed", "Bedrooms", String(r.bedrooms)) +
      fact("bath", "Bathrooms", String(r.bathrooms)) +
      fact("compass", "Orientation", r.orientation) +
      fact("view", "View", r.view);

    u("price").innerHTML = RB.priceHTML(r);

    // call to action by status
    var tel = D.contact && D.contact.phone;
    var telLink = tel ? '<a class="btn btn--ghost btn--block" href="tel:' + esc(tel.replace(/[^\d+]/g, "")) + '">' + icon("phone") + "Call " + esc(tel) + "</a>" : "";
    var cta;
    if (r.status === "available") {
      cta = '<a class="btn btn--gold btn--block" href="#contact" data-ask="' + esc(r.id) + '">Book a private viewing' + icon("arrow") + "</a>" + telLink;
    } else if (r.status === "reserved") {
      cta = '<a class="btn btn--gold btn--block" href="#contact" data-ask="' + esc(r.id) + '">Join the waiting list' + icon("arrow") + "</a>" +
        '<p class="unit__note">This residence is reserved. If the reservation lapses, we will contact the waiting list first.</p>';
    } else {
      cta = '<a class="btn btn--gold btn--block" href="index.html#availability">See available residences' + icon("arrow") + "</a>" +
        '<a class="btn btn--ghost btn--block" href="#contact">Ask about similar residences</a>';
    }
    u("cta").innerHTML = cta;

    // previous / next residence, in the order of data.js
    var i = list.indexOf(r);
    var prev = list[(i - 1 + list.length) % list.length];
    var next = list[(i + 1) % list.length];
    u("pager").innerHTML =
      '<a class="unit__pager-link" href="' + RB.hrefOf(prev) + '" rel="prev">' + icon("back") + "<span><small>Previous</small>Residence " + esc(prev.id) + "</span></a>" +
      '<a class="unit__pager-link unit__pager-link--next" href="' + RB.hrefOf(next) + '" rel="next"><span><small>Next</small>Residence ' + esc(next.id) + "</span>" + icon("arrow") + "</a>";

    var lead = u("contactLead");
    if (lead) {
      lead.textContent = r.status === "sold"
        ? "Residence " + r.id + " has been sold. Tell us what you are looking for and our sales team will suggest similar residences and arrange viewings."
        : "Tell us when you would like to see Residence " + r.id + " and our sales team will send you the floor plan, the price list and viewing times.";
    }
  }

  function notFound(noId) {
    var title = noId ? "Choose a residence" : "Residence not found";
    doc.title = title + " · " + D.brand.fullName;
    u("level").textContent = "Residences";
    u("title").textContent = title;
    u("type").textContent = noId
      ? "Pick a balcony or terrace on the building, or one of the residences below."
      : "The link may be out of date. Pick a balcony or terrace on the building, or one of the residences below.";
    $(".unit").classList.add("is-missing");
    u("cta").innerHTML = '<a class="btn btn--gold btn--block" href="index.html#residences">Choose on the building' + icon("arrow") + "</a>";
    $(".unit__stage").hidden = true;
    $(".plan-info").hidden = true;
    var more = $("#more-title");
    if (more) more.textContent = "Available residences";
    renderMore(D.featured);
  }

  /* "Book a viewing" and similar: preselect the residence in the form */
  function initAskLinks() {
    doc.addEventListener("click", function (e) {
      var ask = e.target.closest && e.target.closest("[data-ask]");
      if (!ask) return;
      var sel = $("#f-residence");
      if (sel && RB.byId[ask.getAttribute("data-ask")]) sel.value = ask.getAttribute("data-ask");
    });
  }

  /* ========================================================= floor-plan stage */
  /* Two ways to look at the type, switched in the toolbar:
     - Picture: the furnished floor-plan picture from "Apartment floor plan/". It zooms with the
       buttons, Ctrl / ⌘ + scroll, a pinch or a double-click, and pans by dragging once zoomed.
     - 3D model: the interactive model (js/viewer.js, downloaded on first use). It rotates by dragging
       or with the rotate button, zooms, and labels the rooms.
     The picture shows first. A type without a picture, or a browser without WebGL, gets one of them. */
  function initStage() {
    var stage = $(".unit__stage");
    var tools = $(".unit__tools");
    var status = $(".unit__status");
    var wheelTip = $(".unit__wheel");
    var help = $("#viewer-help");
    var hintFine = $(".unit__hint-fine");
    var hintTouch = $(".unit__hint-touch");
    var mac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
    var key = mac ? "⌘" : "Ctrl";
    (U.zoomKey || []).forEach(function (el) { el.textContent = key; });

    var hasPicture = !!(plan && plan.image);
    var canModel = !!(plan && plan.model) && RB.hasWebGL2();
    var mode = null;
    var picture = null;
    var model = null; // made on first use
    var hinted = {};  // modes whose gesture hint has been dismissed

    var HINTS = {
      picture: { fine: key + " + scroll or double-click to zoom · Drag to move", touch: "Pinch or double-tap to zoom · Drag to move" },
      model: { fine: "Drag to rotate · " + key + " + scroll to zoom · Right-drag to pan", touch: "Drag to rotate · Pinch to zoom · Two fingers to pan" },
    };
    var HELP = {
      picture: "Floor-plan picture. Press plus or minus to zoom, the arrow keys to move around a zoomed picture, and 0 to reset. You can also hold Control or Command and scroll, pinch, or double-click to zoom, and drag to move. Switch to the 3D model to rotate the residence. The rooms and their sizes are also listed below.",
      model: "Interactive 3D model. Drag or use the arrow keys to rotate and tilt. Hold Control or Command and scroll, pinch, or press plus and minus to zoom. Right-drag or drag with two fingers to pan. Double-click, double-tap, or press R to reset the view. The rooms and their sizes are also listed below.",
    };

    function setStatus(text) {
      status.textContent = text;
      stage.classList.toggle("has-status", !!text);
    }

    if (!hasPicture && !canModel) {
      stage.classList.add("is-failed");
      setStatus(plan && plan.model
        ? "This browser cannot show the 3D floor plan. Every room and its size is listed below."
        : "The floor plan is not available yet. Every room and its size is listed below.");
      return;
    }

    // the Picture / 3D model switch only when both work; rotating needs the model
    if (!hasPicture || !canModel) $$(".tools__modes, .tools__modes-sep", tools).forEach(function (el) { el.hidden = true; });
    if (!canModel) $$('[data-act="rotate"]', tools).forEach(function (el) { el.hidden = true; });

    function refresh() {
      var ready = mode === "picture" ? !!(picture && picture.ready) : !!(model && model.ready);
      var failed = mode === "model" && !!(model && model.failed);
      stage.classList.toggle("is-ready", ready);
      stage.classList.toggle("is-failed", failed);
      setStatus(mode === "model" && model ? model.status : picture && picture.status || "");
    }
    function interacted() {
      hinted[mode] = true;
      stage.classList.add("hint-done");
    }
    function setMode(m) {
      if (m === mode) return;
      mode = m;
      stage.classList.toggle("mode-picture", m === "picture");
      stage.classList.toggle("mode-model", m === "model");
      $$("[data-mode]", tools).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-mode") === m ? "true" : "false"); });
      hintFine.textContent = HINTS[m].fine;
      hintTouch.textContent = HINTS[m].touch;
      if (help) help.textContent = HELP[m];
      stage.classList.toggle("hint-done", !!hinted[m]);
      if (m === "model" && !model) model = initModel();
      refresh();
    }

    if (hasPicture) picture = initPicture();
    setMode(hasPicture ? "picture" : "model");
    tools.hidden = false;

    /* toolbar */
    tools.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-mode")) return setMode(b.getAttribute("data-mode"));
      var act = b.getAttribute("data-act");
      var zoom = b.getAttribute("data-zoom");
      if (act === "rotate") {
        // a picture cannot turn: switch to the model, then give it a quarter turn
        if (mode !== "model") setMode("model");
        model.whenReady(function (v) { v.orbitBy(90, 900); });
      } else if (mode === "picture") {
        if (zoom) picture.zoom(zoom === "in" ? 1.5 : 1 / 1.5);
        else if (act === "reset") picture.reset();
      } else if (model && model.viewer) {
        if (zoom) model.viewer.zoomBy(zoom === "in" ? 0.72 : 1.38);
        else if (act === "reset") model.viewer.reset();
        else if (act === "labels") {
          var on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", on ? "true" : "false");
          model.viewer.setLabels(on);
        }
      }
      interacted();
    });

    /* a plain wheel over the stage scrolls the page; say how to zoom instead */
    var tipTimer = 0;
    stage.addEventListener("wheel", function (e) {
      if (!stage.classList.contains("is-ready") || e.ctrlKey || e.metaKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      if (e.target.closest && e.target.closest(".unit__tools, .unit__tour")) return;
      wheelTip.classList.add("is-shown");
      clearTimeout(tipTimer);
      tipTimer = setTimeout(function () { wheelTip.classList.remove("is-shown"); }, 1400);
    }, { capture: true, passive: true });

    /* ---------------------------------------------------------- the picture */
    function initPicture() {
      var host = $("#unit-picture");
      var im = plan.image;
      var api = { ready: false, status: "" };
      if (im.background) stage.style.setProperty("--plan-bg", im.background);
      stage.classList.add("has-picture");

      var img = doc.createElement("img");
      img.className = "unit__plan";
      img.width = im.width || 1448;
      img.height = im.height || 1086;
      if (im.srcset) {
        img.srcset = im.srcset;
        img.sizes = "(min-width: 1024px) 66vw, 100vw";
      }
      img.alt = plan.name + " floor plan, furnished: " + lowerFirst(plan.summary || "") + ".";
      img.decoding = "async";
      img.draggable = false;
      img.setAttribute("fetchpriority", "high"); // the largest picture above the fold
      img.addEventListener("load", function () { api.ready = true; refresh(); });
      img.addEventListener("error", function () {
        api.status = "The floor-plan picture could not be loaded. Every room and its size is listed below.";
        refresh();
      });
      img.src = im.src;
      host.appendChild(img);

      // zoom s (1 = fitted) and offset x, y in px; the picture is centred in host and scales about its centre
      var s = 1, x = 0, y = 0;
      var MAX = 4;
      function apply(animate) {
        img.style.transition = animate && !reducedMotion ? "transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)" : "none";
        img.style.transform = s === 1 && !x && !y ? "" : "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
        stage.classList.toggle("is-zoomed", s > 1.001);
      }
      // a zoomed picture can be moved until its edge meets the edge of the picture area, no further
      function clampPan() {
        var mx = Math.max(0, (img.offsetWidth * s - host.clientWidth) / 2);
        var my = Math.max(0, (img.offsetHeight * s - host.clientHeight) / 2);
        x = Math.max(-mx, Math.min(mx, x));
        y = Math.max(-my, Math.min(my, y));
      }
      // zoom by f, keeping the point (px, py) (from the centre of host) where it is on screen
      function zoomAt(f, px, py, animate) {
        var s1 = Math.max(1, Math.min(MAX, s * f));
        var k = s1 / s;
        x = px - (px - x) * k;
        y = py - (py - y) * k;
        s = s1;
        if (s === 1) { x = 0; y = 0; }
        clampPan();
        apply(animate);
      }
      function fromCentre(cx, cy) {
        var b = host.getBoundingClientRect();
        return [cx - (b.left + b.width / 2), cy - (b.top + b.height / 2)];
      }
      api.zoom = function (f) { zoomAt(f, 0, 0, true); };
      api.reset = function () { s = 1; x = 0; y = 0; apply(true); };

      // Ctrl / ⌘ + wheel and trackpad pinches (which arrive as Ctrl + wheel)
      stage.addEventListener("wheel", function (e) {
        if (mode !== "picture" || !(e.ctrlKey || e.metaKey) || !api.ready) return;
        e.preventDefault();
        var p = fromCentre(e.clientX, e.clientY);
        var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
        zoomAt(Math.exp(-Math.max(-200, Math.min(200, d)) * 0.0025), p[0], p[1], false);
        interacted();
      }, { passive: false });

      // one pointer drags a zoomed picture; two pinch and drag
      var pts = {};
      var prev = null;
      function gesture() {
        var ids = Object.keys(pts);
        if (!ids.length) return null;
        var a = pts[ids[0]], b = pts[ids[1]] || a;
        return { n: ids.length, mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dist: Math.hypot(a[0] - b[0], a[1] - b[1]) };
      }
      host.addEventListener("pointerdown", function (e) {
        if (mode !== "picture" || !api.ready || (e.pointerType === "mouse" && e.button !== 0)) return;
        pts[e.pointerId] = [e.clientX, e.clientY];
        try { host.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
        prev = gesture();
      });
      host.addEventListener("pointermove", function (e) {
        if (!pts[e.pointerId]) return;
        pts[e.pointerId] = [e.clientX, e.clientY];
        var now = gesture();
        if (prev && now.n === prev.n) {
          if (now.n > 1 && prev.dist > 0) {
            x += now.mid[0] - prev.mid[0];
            y += now.mid[1] - prev.mid[1];
            var p = fromCentre(now.mid[0], now.mid[1]);
            zoomAt(now.dist / prev.dist, p[0], p[1], false);
            interacted();
          } else if (s > 1.001) {
            x += now.mid[0] - prev.mid[0];
            y += now.mid[1] - prev.mid[1];
            clampPan();
            apply(false);
            stage.classList.add("is-dragging");
            interacted();
          }
        }
        prev = now;
      });
      function lift(e) {
        if (!pts[e.pointerId]) return;
        delete pts[e.pointerId];
        prev = gesture();
        if (!prev) stage.classList.remove("is-dragging");
      }
      host.addEventListener("pointerup", lift);
      host.addEventListener("pointercancel", lift);

      host.addEventListener("dblclick", function (e) {
        if (mode !== "picture" || !api.ready) return;
        if (s > 1.001) api.reset();
        else {
          var p = fromCentre(e.clientX, e.clientY);
          zoomAt(2.5, p[0], p[1], true);
        }
        interacted();
      });

      host.addEventListener("keydown", function (e) {
        if (e.altKey || e.ctrlKey || e.metaKey || !api.ready) return;
        var step = 60;
        if (e.key === "+" || e.key === "=") api.zoom(1.5);
        else if (e.key === "-" || e.key === "_") api.zoom(1 / 1.5);
        else if (e.key === "0" || e.key === "r" || e.key === "R") api.reset();
        else if (s > 1.001 && /^Arrow/.test(e.key)) {
          // arrows move the view, so the picture moves the other way
          if (e.key === "ArrowLeft") x += step;
          else if (e.key === "ArrowRight") x -= step;
          else if (e.key === "ArrowUp") y += step;
          else y -= step;
          clampPan();
          apply(true);
        } else return;
        e.preventDefault();
        interacted();
      });

      // keep a zoomed picture inside its limits when the stage changes size
      if (window.ResizeObserver) new ResizeObserver(function () { clampPan(); apply(false); }).observe(host);
      return api;
    }

    /* --------------------------------------------------------- the 3D model */
    function initModel() {
      var host = $("#unit-viewer");
      var V = D.viewer || {};
      var api = { viewer: null, ready: false, failed: false, status: "Loading the 3D model…" };
      var waiting = [];
      api.whenReady = function (fn) {
        if (api.ready) fn(api.viewer);
        else if (!api.failed) waiting.push(fn);
      };
      function fail(reason) {
        if (api.failed) return;
        api.failed = true;
        waiting = [];
        console.warn("RB Residences: 3D floor plan unavailable (" + reason + ").");
        if (api.viewer) { try { api.viewer.dispose(); } catch (e) { /* already gone */ } api.viewer = null; }
        api.status = reason === "webgl"
          ? "This browser cannot show the 3D model." + (hasPicture ? " The picture shows the whole residence." : "")
          : "The 3D model could not be loaded." + (hasPicture ? " The picture shows the whole residence." : "");
        refresh();
      }
      var rooms = plan.rooms || [];
      function mount() {
        if (!window.BuildingViewer || !window.BuildingViewer.mountViewer) return fail("script");
        try {
          var FV = FP.viewer || {};
          api.viewer = window.BuildingViewer.mountViewer(host, {
            model: plan.model,
            view: plan.view || FV.view,
            fitMargin: FV.fitMargin,
            viewShift: FV.viewShift,
            // the page keeps scrolling under the wheel; Ctrl / ⌘ + wheel, pinch and the buttons zoom
            wheelZoom: false,
            // labels float at about table height, so walls in front of a room hide them less often
            labels: rooms.map(function (rm) { return { text: rm.name, detail: rm.size, minor: !!rm.minor, position: [rm.at[0], 0.9, rm.at[1]] }; }),
            onReady: function () {
              if (api.failed) return;
              api.ready = true;
              api.status = "";
              refresh();
              var todo = waiting;
              waiting = [];
              todo.forEach(function (fn) { fn(api.viewer); });
            },
            onError: fail,
            onInteract: interacted,
          });
          api.viewer.canvas.setAttribute("aria-describedby", "viewer-help");
        } catch (err) {
          fail(err && err.message ? err.message : "mount");
        }
      }
      var sc = doc.createElement("script");
      sc.src = V.script || "js/viewer.js";
      sc.async = true;
      sc.onload = function () {
        // pre-rendered textures first (decoded off the main thread), then let the page paint before building
        var BV = window.BuildingViewer;
        var textures = BV && BV.preload ? BV.preload(plan.model, { textureBase: V.textures }) : Promise.resolve();
        textures.then(function () {
          if (window.requestIdleCallback) window.requestIdleCallback(mount, { timeout: 600 });
          else setTimeout(mount, 30);
        });
      };
      sc.onerror = function () { fail("script"); };
      doc.head.appendChild(sc);
      return api;
    }
  }

  /* ====================================================== 3D apartment tour */
  /* The type's room-tour video in a pop-up. It never plays by itself: the scroll wheel, a swipe, the
     arrow keys or the slider move it forward and back, so the visitor sets the pace. The file is
     downloaded whole before the first move (seeking inside a half-loaded file stalls), and the shown
     time eases towards the target so the picture glides instead of jumping a frame at a time. */
  function initTour() {
    var T = FP.tour || {};
    var src = plan && plan.tour;
    var btn = $(".unit__tour");
    var dlg = $("#tour");
    if (!src || !src.video || !btn || !dlg) return;

    var video = $(".tour__video", dlg);
    var loading = $(".tour__loading", dlg);
    var loadingText = $(".tour__loading-text", dlg);
    var meter = $(".tour__meter-fill", dlg);
    var hint = $(".tour__hint", dlg);
    var range = $(".tour__range", dlg);
    var FPS = 30;
    var upIsForward = T.forward !== "down";
    var perPx = 0; // seconds of tour per pixel of scrolling, known once the video's length is
    var coarse = RB.mq("(pointer: coarse)").matches;

    (U.tourLabel || []).forEach(function (el) { if (T.label) el.textContent = T.label; });
    btn.hidden = false;

    // the words follow the direction setting; a swipe down is what scrolls a touch page up
    var fwd = upIsForward ? "up" : "down";
    var back = upIsForward ? "down" : "up";
    // the second half drops out on narrow screens; the line under the slider says it too
    $(".tour__hint-text", dlg).innerHTML = (coarse
      ? "Swipe " + back + " to walk through<span class=\"tour__hint-more\">, " + fwd + " to go back</span>"
      : "Scroll " + fwd + " to walk through<span class=\"tour__hint-more\">, " + back + " to go back</span>");
    if (coarse) $(".tour__hint-icon use", dlg).setAttribute("href", "#i-swipe");
    $(".tour__keys", dlg).textContent = coarse
      ? "Swipe " + back + " to move forward and " + fwd + " to go back, or drag the bar."
      : "Scroll " + fwd + " to move forward and " + back + " to go back. Arrow keys and the bar work too.";

    var duration = 0;
    var target = 0; // where the visitor has scrolled to (s)
    var shown = 0;  // where the picture is, easing towards target (s)
    var ready = false;
    var loadPromise = null;
    var raf = 0;
    var last = 0;
    var dragging = false;   // the slider is held
    var velocity = 0;       // touch flick, px per second in page-scroll direction
    var inertia = false;    // a flick is still coasting

    /* ---- download, then hand the whole file to the video element */
    var setMeter = function (k) { meter.style.transform = "scaleX(" + Math.max(0, Math.min(1, k)) + ")"; };
    var download = function () {
      if (!window.fetch || location.protocol === "file:") return Promise.reject(new Error("no fetch"));
      return fetch(src.video).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        var total = Number(res.headers.get("content-length")) || 0;
        if (!res.body || !res.body.getReader || !total) return res.blob();
        var reader = res.body.getReader();
        var parts = [];
        var got = 0;
        var pump = function () {
          return reader.read().then(function (step) {
            if (step.done) return new Blob(parts, { type: "video/mp4" });
            parts.push(step.value);
            got += step.value.length;
            setMeter(got / total);
            loadingText.textContent = "Loading the tour · " + Math.floor((got / total) * 100) + "%";
            return pump();
          });
        };
        return pump();
      }).then(function (blob) { return URL.createObjectURL(blob); });
    };
    var load = function () {
      if (loadPromise) return loadPromise;
      if (src.poster && !video.getAttribute("poster")) video.setAttribute("poster", src.poster);
      dlg.classList.remove("is-failed");
      loadingText.textContent = "Loading the tour";
      setMeter(0);
      loadPromise = download()
        // opened from disk, or the download failed: let the browser stream the file instead
        .catch(function () { return src.video; })
        .then(function (url) {
          return new Promise(function (resolve, reject) {
            var ok = function () {
              video.removeEventListener("error", bad);
              resolve();
            };
            var bad = function () {
              video.removeEventListener("loadeddata", ok);
              reject(new Error("video"));
            };
            video.addEventListener("loadeddata", ok, { once: true });
            video.addEventListener("error", bad, { once: true });
            video.preload = "auto";
            video.src = url;
            video.load();
          });
        })
        .then(function () {
          duration = video.duration || 0;
          perPx = duration / (T.scrollLength || 3000);
          ready = true;
          range.disabled = false;
          dlg.classList.add("is-ready");
          loadingText.textContent = "";
          // iOS Safari draws seeked frames only once the video has played; it is muted, so this is allowed
          var p = video.play();
          if (p && p.then) p.then(function () { video.pause(); video.currentTime = shown; }, function () {});
          else video.pause();
          kick();
        })
        .catch(function () {
          loadPromise = null; // let the next opening try again
          dlg.classList.add("is-failed");
          loadingText.textContent = "The tour could not be loaded. Please check your connection and try again.";
        });
      return loadPromise;
    };

    /* ---- the picture follows the target */
    var kick = function () {
      if (raf || !dlg.open) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    var frame = function (now) {
      raf = 0;
      var dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      var k = reducedMotion ? 1 : 1 - Math.exp(-dt * 9);
      shown += (target - shown) * k;
      if (Math.abs(target - shown) < 0.002) shown = target;
      // one seek at a time: queuing them makes the picture lag further and further behind
      if (ready && !video.seeking && Math.abs(video.currentTime - shown) > 0.5 / FPS) video.currentTime = shown;
      if (!dragging && duration) setRange(shown);
      if (shown !== target || (ready && video.seeking) || inertia) raf = requestAnimationFrame(frame);
      if (inertia) coast(dt);
    };
    var setRange = function (t) {
      range.value = String(Math.round((t / duration) * 1000));
      range.style.setProperty("--p", ((t / duration) * 100).toFixed(2) + "%");
      range.setAttribute("aria-valuetext", Math.round(t) + " of " + Math.round(duration) + " seconds");
    };
    var moveTo = function (t) {
      if (!ready) return;
      target = Math.max(0, Math.min(duration, t));
      dlg.classList.add("has-moved");
      kick();
    };
    // px of page scrolling: positive = down. With forward "up", scrolling up (negative) walks forward.
    var scrollBy = function (px) { moveTo(target + (upIsForward ? -px : px) * perPx); };

    /* ---- input */
    dlg.addEventListener("wheel", function (e) {
      e.preventDefault(); // the page behind stays put
      if (e.ctrlKey) return; // pinch-zoom on a trackpad
      var px = e.deltaY;
      if (e.deltaMode === 1) px *= 16;
      else if (e.deltaMode === 2) px *= window.innerHeight;
      scrollBy(px);
    }, { passive: false });

    // touch: the finger drags the page, so a swipe down counts as scrolling up; a flick keeps coasting
    var touchY = null;
    var touchT = 0;
    var TOUCH_GAIN = 2.5; // phone screens are short: a full tour should not take a dozen swipes
    var coast = function (dt) {
      velocity *= Math.exp(-dt * 3.2);
      if (Math.abs(velocity) < 30 || !ready) { inertia = false; return; }
      scrollBy(velocity * dt);
    };
    dlg.addEventListener("touchstart", function (e) {
      if (e.target === range || e.touches.length !== 1) { touchY = null; return; }
      touchY = e.touches[0].clientY;
      touchT = e.timeStamp;
      velocity = 0;
      inertia = false;
    }, { passive: true });
    dlg.addEventListener("touchmove", function (e) {
      if (touchY === null) return;
      e.preventDefault();
      var y = e.touches[0].clientY;
      var px = (touchY - y) * TOUCH_GAIN;
      var dt = Math.max(1, e.timeStamp - touchT) / 1000;
      velocity = 0.8 * (px / dt) + 0.2 * velocity;
      touchY = y;
      touchT = e.timeStamp;
      scrollBy(px);
    }, { passive: false });
    dlg.addEventListener("touchend", function (e) {
      if (touchY === null) return;
      touchY = null;
      // a finger that stopped before lifting should not coast
      if (e.timeStamp - touchT > 80 || reducedMotion) velocity = 0;
      inertia = Math.abs(velocity) > 60;
      kick();
    });

    var STEP = 1; // s per arrow key
    dlg.addEventListener("keydown", function (e) {
      if (e.target === range || e.altKey || e.ctrlKey || e.metaKey) return;
      var f = upIsForward ? 1 : -1;
      var move = { ArrowUp: STEP * f, ArrowDown: -STEP * f, PageUp: 4 * f, PageDown: -4 * f, ArrowRight: STEP, ArrowLeft: -STEP }[e.key];
      if (move !== undefined) moveTo(target + move);
      else if (e.key === "Home") moveTo(0);
      else if (e.key === "End") moveTo(duration);
      else return;
      e.preventDefault();
    });

    range.addEventListener("pointerdown", function () { dragging = true; });
    window.addEventListener("pointerup", function () { dragging = false; });
    window.addEventListener("pointercancel", function () { dragging = false; });
    range.addEventListener("input", function () { moveTo((Number(range.value) / 1000) * duration); });

    /* ---- open and close */
    var open = function () {
      if (dlg.open) return;
      if (typeof dlg.showModal === "function") dlg.showModal();
      else dlg.setAttribute("open", "");
      doc.documentElement.classList.add("tour-open");
      load();
      kick();
    };
    var close = function () {
      if (!dlg.open) return;
      if (typeof dlg.close === "function") dlg.close();
      else { dlg.removeAttribute("open"); dlg.dispatchEvent(new Event("close")); }
    };
    dlg.addEventListener("close", function () {
      doc.documentElement.classList.remove("tour-open");
      cancelAnimationFrame(raf);
      raf = 0;
      inertia = false;
      video.pause();
      // the tour keeps its place; with no dialog support, focus goes back by hand
      if (typeof dlg.showModal !== "function") btn.focus();
    });
    btn.addEventListener("click", open);
    // start the download while the pointer is on the way to clicking
    btn.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") load(); });
    $(".tour__close", dlg).addEventListener("click", close);
    // a click on the dimmed area around the frame closes it
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  }

  /* ================================================================== rooms */
  function renderRooms() {
    var el = u("rooms");
    if (!plan) {
      $(".plan-info .rooms").hidden = true;
      return;
    }
    // "Floor plan · Type B", and which other residences share it
    (U.planName || []).forEach(function (e) { e.textContent = plan.name; });
    u("planSummary").textContent = plan.summary || "";
    var same = list.filter(function (x) { return x !== r && x.plan === r.plan; }).map(function (x) { return x.id; });
    u("planShared").textContent = same.length
      ? "Residences " + same.join(" and ") + " have the same layout."
      : "";
    el.innerHTML = (plan.rooms || []).map(function (rm) {
      return '<li><span class="rooms__name">' + esc(rm.name) + '</span><span class="rooms__size">' + esc(rm.size || "") + "</span></li>";
    }).join("");
    u("planNote").textContent = FP.note || "";
  }

  /* =========================================== position in the building */
  function renderLocator() {
    var svg = $(".locator__svg");
    if (!svg) return;
    list.forEach(function (x) {
      var pts = RB.points(x.shape);
      var current = x === r;
      var a = RB.svgEl("a", {
        class: "spot spot--" + x.status + (current ? " is-current" : ""),
        href: RB.hrefOf(x),
        "aria-label": "Residence " + x.id + ", " + RB.levelOf(x) + ", " + x.type + ", " + STATUS[x.status].toLowerCase() + (current ? " (this residence)" : ""),
      });
      if (current) a.setAttribute("aria-current", "page");
      a.appendChild(RB.svgEl("polygon", { class: "spot__hit", points: RB.pointsAttr(RB.hitArea(x, pts)) }));
      a.appendChild(RB.svgEl("polygon", { class: "spot__shape", points: RB.pointsAttr(pts) }));
      svg.appendChild(a);
    });
    u("locatorCaption").textContent = "Residence " + r.id + " is highlighted on the " + lowerFirst(RB.levelOf(r)) +
      ". Choose another balcony or terrace to open that residence.";
  }

  /* ========================================================= more residences */
  function renderMore(fixedIds) {
    var el = $("#more-list");
    if (!el) return;
    // other residences: available first, then reserved, then sold; same number of bedrooms first
    var rank = { available: 0, reserved: 1, sold: 2 };
    var ids = fixedIds || list.filter(function (x) { return x !== r; }).sort(function (a, b) {
      return rank[a.status] - rank[b.status] || (a.bedrooms === r.bedrooms ? 0 : 1) - (b.bedrooms === r.bedrooms ? 0 : 1);
    }).slice(0, 3).map(function (x) { return x.id; });
    var cards = RB.renderCards(el, ids);
    // the crops come from the building photo; fetch it only when the section is near
    var photo = "assets/img/building-1280.webp";
    if (!window.IntersectionObserver) return cards.setPhoto(photo);
    var io = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect();
      cards.setPhoto(photo);
    }, { rootMargin: "400px 0px" });
    io.observe(el);
  }

  /* ================================================================ scroll */
  function initScroll() {
    var surface = RB.headerSurface();
    var ticking = false;
    var frame = function () { ticking = false; surface(); };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }, { passive: true });
    window.addEventListener("resize", frame);
    frame();
    if (reducedMotion) doc.documentElement.style.scrollBehavior = "auto";
  }
})();
