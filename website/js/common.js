/*
 * RB Residences: helpers and page parts shared by the homepage (main.js) and the
 * residence page (residence.js). Reads window.SITE_DATA (js/data.js) and exposes window.RB.
 * Plain script, no modules or fetches of local files, so the pages also open from disk.
 */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  var doc = document;
  if (!D) return;

  /* ------------------------------------------------------------ helpers */
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var get = function (obj, path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  var mq = function (q) { return window.matchMedia(q); };
  var NS = "http://www.w3.org/2000/svg";
  var svgEl = function (tag, attrs) {
    var el = doc.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };
  var icon = function (name, cls) { return '<svg class="icon' + (cls ? " " + cls : "") + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>'; };

  var euro = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
  var STATUS = { available: "Available", reserved: "Reserved", sold: "Sold" };
  var byId = {};
  (D.residences || []).forEach(function (r) { byId[r.id] = r; });
  var levelOf = function (r) { return (D.levels && D.levels[r.floor]) || "Floor " + r.floor; };
  var hrefOf = function (r) { return "residence.html?id=" + encodeURIComponent(r.id); };
  var priceHTML = function (r) {
    return r.status === "sold" ? "Sold" : "<small>From</small> €" + euro.format(r.price) + " <small>+ VAT</small>";
  };
  var priceText = function (r) { return r.status === "sold" ? "sold" : "from €" + euro.format(r.price) + " plus VAT"; };
  var points = function (shape) {
    return shape.trim().split(/\s+/).map(function (p) { return p.split(",").map(Number); });
  };
  var pointsAttr = function (pts) { return pts.map(function (p) { return p[0] + "," + p[1]; }).join(" "); };
  var centroid = function (pts) {
    var a = 0, cx = 0, cy = 0;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i], q = pts[(i + 1) % pts.length];
      var f = p[0] * q[1] - q[0] * p[1];
      a += f; cx += (p[0] + q[0]) * f; cy += (p[1] + q[1]) * f;
    }
    if (Math.abs(a) < 1e-6) return pts[0];
    return [cx / (3 * a), cy / (3 * a)];
  };

  /* Convex hull (monotone chain), used to grow the hit area of a balcony upwards. */
  var hull = function (pts) {
    var p = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var cross = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); };
    var lower = [], upper = [], i;
    for (i = 0; i < p.length; i++) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p[i]) <= 0) lower.pop();
      lower.push(p[i]);
    }
    for (i = p.length - 1; i >= 0; i--) {
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p[i]) <= 0) upper.pop();
      upper.push(p[i]);
    }
    return lower.slice(0, -1).concat(upper.slice(0, -1));
  };
  /* Hit area of a residence outline: floors above the garden also cover the glazing behind the balcony. */
  var hitArea = function (r, pts) {
    return r.floor >= 1 ? hull(pts.concat(pts.map(function (p) { return [p[0], p[1] - 60]; }))) : pts;
  };

  /* =============================================================== data */
  function bindData() {
    $$("[data-bind]").forEach(function (el) {
      var v = get(D, el.getAttribute("data-bind"));
      if (v != null) el.textContent = v;
    });
    $$("[data-bind-lines]").forEach(function (el) {
      var v = get(D, el.getAttribute("data-bind-lines"));
      if (!Array.isArray(v)) return;
      el.textContent = "";
      v.forEach(function (line, i) {
        if (i) el.appendChild(doc.createElement("br"));
        el.appendChild(doc.createTextNode(line));
      });
    });
    $$("[data-bind-tel]").forEach(function (el) {
      var v = get(D, el.getAttribute("data-bind-tel"));
      if (!v) return;
      el.textContent = v;
      el.href = "tel:" + v.replace(/[^\d+]/g, "");
    });
    $$("[data-bind-mail]").forEach(function (el) {
      var v = get(D, el.getAttribute("data-bind-mail"));
      if (!v) return;
      el.textContent = v;
      el.href = "mailto:" + v;
    });
    var social = $("#social-list");
    if (social && D.contact && D.contact.social) {
      social.innerHTML = D.contact.social.map(function (s) {
        var name = s.label.toLowerCase().replace(/[^a-z]/g, "");
        return '<li><a href="' + esc(s.url) + '" rel="noopener">' + icon(name) + esc(s.label) + "</a></li>";
      }).join("");
    }
    $$(".wordmark[aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", D.brand.fullName + (el.getAttribute("href") === "#top" ? ", back to top" : ", home page"));
    });
    var year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ============================================================= header */
  function initHeader() {
    var header = $("#site-header");
    var toggle = $(".menu-toggle");
    var nav = $("#site-nav");
    if (!header || !toggle || !nav) return;
    var setMenu = function (open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function () { setMenu(!header.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    doc.addEventListener("pointerdown", function (e) {
      if (header.classList.contains("is-open") && !header.contains(e.target)) setMenu(false);
    });
    var wide = mq("(min-width: 961px)");
    var onWide = function () { if (wide.matches) setMenu(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
  }

  /* Denser header glass while it sits over a light section. Returns the update function (call it on scroll). */
  function headerSurface() {
    var header = $("#site-header");
    var light = $$('[data-surface="light"]');
    return function () {
      if (!header) return;
      var hr = header.getBoundingClientRect();
      var y = hr.top + hr.height / 2;
      var onLight = light.some(function (s) { var r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
      header.classList.toggle("is-on-light", onLight);
    };
  }

  /* ========================================================= residence cards */
  /* Cards for the given residence ids. The picture is a crop of the building photo around each balcony;
     `photoSrc` is set once it is known (the homepage reuses its loaded photo, other pages pass a URL). */
  function renderCards(list, ids) {
    var P = D.picture || { width: 1920, height: 1080 };
    var S = 3.1; // background width as a multiple of the card width
    var ky = (S * P.height / P.width) / 0.75; // background height / card height (4:3 card)
    list.innerHTML = ids.map(function (id) {
      var r = byId[id];
      if (!r) return "";
      var c = centroid(points(r.shape));
      var px = clamp(((c[0] / P.width) * S - 0.5) / (S - 1), 0, 1) * 100;
      var py = clamp(((c[1] / P.height) * ky - 0.5) / (ky - 1), 0, 1) * 100;
      var slug = r.id.replace(/[^a-z0-9]/gi, "-");
      return '<li class="avail__item"><article class="r-card" aria-labelledby="rc-' + slug + '">' +
        '<div class="r-card__media" style="background-position:' + px.toFixed(1) + "% " + py.toFixed(1) + '%">' +
        '<span class="status status--' + r.status + '">' + STATUS[r.status] + "</span></div>" +
        '<div class="r-card__body">' +
        '<p class="r-card__floor">' + esc(levelOf(r)) + "</p>" +
        '<h3 class="r-card__name" id="rc-' + slug + '">Residence ' + esc(r.id) + "</h3>" +
        '<p class="r-card__type">' + esc(r.type) + "</p>" +
        '<ul class="r-card__facts">' +
        "<li>" + icon("area") + r.interior + " m² interior</li>" +
        "<li>" + icon("terrace") + r.terrace + " m² " + (r.floor === 0 ? "outdoor" : "terrace") + "</li>" +
        "<li>" + icon("bed") + r.bedrooms + (r.bedrooms === 1 ? " bedroom" : " bedrooms") + "</li>" +
        "</ul>" +
        '<p class="r-card__price">' + priceHTML(r) + "</p>" +
        '<a class="text-link r-card__link" href="' + hrefOf(r) + '">View residence<span class="sr-only"> ' + esc(r.id) + "</span></a>" +
        "</div></article></li>";
    }).join("");
    return {
      setPhoto: function (src) {
        $$(".r-card__media", list).forEach(function (m) { m.style.backgroundImage = 'url("' + src + '")'; });
      },
    };
  }

  /* ============================================================== form */
  /* Enquiry form. `preselect`: residence id chosen in the "Residence of interest" list. */
  function initForm(preselect) {
    var form = $("#enquiry");
    if (!form) return;
    var done = $("#form-done");
    var status = $("#form-status");
    var submit = $('button[type="submit"]', form);
    var select = $("#f-residence");
    var warned = false;
    var attempted = false;

    D.residences.filter(function (r) { return r.status !== "sold"; }).forEach(function (r) {
      var o = doc.createElement("option");
      o.value = r.id;
      o.textContent = "Residence " + r.id + " · " + r.type + (r.status === "reserved" ? " (reserved)" : "");
      select.appendChild(o);
    });
    if (preselect && byId[preselect] && byId[preselect].status !== "sold") select.value = preselect;

    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var rules = {
      name: function (el) { return el.value.trim() ? "" : "Please enter your full name."; },
      email: function (el) {
        var v = el.value.trim();
        if (!v) return "Please enter your email address.";
        return EMAIL.test(v) ? "" : "Please enter a valid email address, for example name@example.com.";
      },
      phone: function (el) {
        var v = el.value.trim();
        if (!v) return "";
        var digits = v.replace(/\D/g, "").length;
        return /^\+?[\d\s().\/-]+$/.test(v) && digits >= 6 && digits <= 15 ? "" : "Please enter a valid phone number: digits only, with an optional + at the start.";
      },
      consent: function (el) { return el.checked ? "" : "Please confirm that we may contact you about your enquiry."; },
    };
    var fields = Object.keys(rules).map(function (name) {
      var el = form.elements[name];
      return { name: name, el: el, error: $("#" + el.id + "-error"), dirty: false };
    });

    var show = function (f, msg) {
      f.error.textContent = msg;
      f.error.hidden = !msg;
      if (msg) {
        f.el.setAttribute("aria-invalid", "true");
        f.el.setAttribute("aria-describedby", f.error.id);
      } else {
        f.el.removeAttribute("aria-invalid");
        f.el.removeAttribute("aria-describedby");
      }
    };
    var check = function (f) { var msg = rules[f.name](f.el); show(f, msg); return !msg; };

    fields.forEach(function (f) {
      f.el.addEventListener(f.el.type === "checkbox" ? "change" : "input", function () {
        f.dirty = true;
        if (f.el.getAttribute("aria-invalid") === "true") check(f); // clear the error as soon as it is fixed
      });
      f.el.addEventListener("blur", function () { if (f.dirty || attempted) check(f); });
    });

    var setBusy = function (busy) {
      submit.disabled = busy;
      submit.textContent = busy ? "Sending…" : "Send enquiry";
    };

    var succeed = function (values) {
      var first = values.name.split(/\s+/)[0];
      $("#form-done-title").textContent = "Thank you, " + first + ".";
      $("#form-done-text").textContent = "We have received your enquiry and will reply to " + values.email + " within one working day.";
      form.hidden = true;
      done.hidden = false;
      done.focus();
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      attempted = true;
      status.hidden = true;
      var firstBad = null;
      fields.forEach(function (f) { if (!check(f) && !firstBad) firstBad = f.el; });
      if (firstBad) { firstBad.focus(); return; }

      var values = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        residence: form.elements.residence.value,
        message: form.elements.message.value.trim(),
        consent: true,
        page: location.href.split("#")[0],
        sentAt: new Date().toISOString(),
      };

      if (!D.formEndpoint) {
        if (!warned) {
          warned = true;
          console.warn("RB Residences: formEndpoint is empty in js/data.js, so the enquiry was not sent anywhere.");
        }
        succeed(values);
        return;
      }

      setBusy(true);
      fetch(D.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          setBusy(false);
          succeed(values);
        })
        .catch(function () {
          setBusy(false);
          status.textContent = "Your enquiry could not be sent. Please check your connection and try again, or email us at " + D.contact.email + ".";
          status.hidden = false;
        });
    });

    $("#form-again").addEventListener("click", function () {
      form.reset();
      if (preselect && byId[preselect] && byId[preselect].status !== "sold") select.value = preselect;
      attempted = false;
      fields.forEach(function (f) { f.dirty = false; show(f, ""); });
      status.hidden = true;
      done.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  /* True if the browser supports WebGL2 (the 3D viewer needs it). Deliberately does not create a
     context: on a fresh page that blocks the page for up to a second. If the GPU still refuses one,
     the viewer reports it through onError("webgl") and the page falls back then. */
  function hasWebGL2() {
    return typeof window.WebGL2RenderingContext === "function";
  }

  window.RB = {
    $: $, $$: $$, clamp: clamp, esc: esc, mq: mq, svgEl: svgEl, icon: icon,
    euro: euro, STATUS: STATUS, byId: byId, levelOf: levelOf, hrefOf: hrefOf,
    priceHTML: priceHTML, priceText: priceText, points: points, pointsAttr: pointsAttr, centroid: centroid, hull: hull, hitArea: hitArea,
    bindData: bindData, initHeader: initHeader, headerSurface: headerSurface,
    renderCards: renderCards, initForm: initForm, hasWebGL2: hasWebGL2,
  };
})();
