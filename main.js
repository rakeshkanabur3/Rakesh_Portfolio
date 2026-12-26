/* =========================================================
   Rakesh Kanabur — portfolio
   Zero dependencies. Content comes from data.js.
   ========================================================= */
(function () {
  "use strict";

  var P = window.PROFILE || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- tiny helpers ---------- */
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function set(id, html) { var n = el(id); if (n) n.innerHTML = html; }

  /* =========================================================
     1. Render content
     ========================================================= */
  document.title = (P.name || "Portfolio") + " \u2014 " + (P.role || "Portfolio");

  var first = (P.name || "").split(" ")[0] || "Portfolio";
  set("navName", esc(first));
  set("footName", "\u00A9 " + new Date().getFullYear() + " " + esc(P.name || ""));

  set("heroEyebrow", esc([P.role, P.location].filter(Boolean).join("  \u00B7  ")));
  set("heroName", esc(P.name || ""));
  set("heroTagline", esc(P.tagline || ""));

  var L = P.links || {};
  var heroBtns = [];
  heroBtns.push('<a class="btn btn--primary" href="#projects">View my work</a>');
  if (L.email) heroBtns.push('<a class="btn" href="mailto:' + esc(L.email) + '">Get in touch</a>');
  if (L.resume) heroBtns.push('<a class="btn" href="' + esc(L.resume) + '" target="_blank" rel="noopener">Resume</a>');
  set("heroActions", heroBtns.join(""));

  set("heroStats", (P.stats || []).map(function (s) {
    return "<li><b>" + esc(s.value) + "</b><span>" + esc(s.label) + "</span></li>";
  }).join(""));

  set("aboutBody", (P.about || []).map(function (p) {
    return "<p>" + esc(p) + "</p>";
  }).join(""));

  set("skillsGrid", (P.skills || []).map(function (g) {
    return '<div class="skillcard reveal"><h3>' + esc(g.group) + "</h3><ul class=\"chips\">" +
      (g.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
      "</ul></div>";
  }).join(""));

  set("timeline", (P.timeline || []).map(function (t) {
    return '<li class="tl reveal">' +
      '<p class="tl__period">' + esc(t.period) + "</p>" +
      '<h3 class="tl__title">' + esc(t.title) + "</h3>" +
      '<p class="tl__org">' + esc(t.org) + "</p>" +
      "<ul>" + (t.points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      "</li>";
  }).join(""));

  var accents = { blue: 1, violet: 1, cyan: 1, amber: 1 };
  set("cards", (P.projects || []).map(function (p, i) {
    var acc = accents[p.accent] ? p.accent : "blue";
    var links = [];
    if (p.link) links.push('<a href="' + esc(p.link) + '" target="_blank" rel="noopener">Live demo \u2197</a>');
    if (p.code) links.push('<a href="' + esc(p.code) + '" target="_blank" rel="noopener">Source \u2197</a>');
    return '<article class="card card--' + acc + ' reveal" tabindex="0">' +
      '<span class="card__glow" aria-hidden="true"></span>' +
      '<span class="card__no">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<h3 class="card__name">' + esc(p.name) + "</h3>" +
      '<p class="card__blurb">' + esc(p.blurb) + "</p>" +
      '<ul class="card__tags">' + (p.tags || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      (links.length ? '<div class="card__links">' + links.join("") + "</div>" : "") +
      "</article>";
  }).join(""));

  set("contactNote", esc(P.contactNote || ""));
  var cl = [];
  if (L.email) cl.push('<a class="btn btn--primary" href="mailto:' + esc(L.email) + '">' + esc(L.email) + "</a>");
  if (L.linkedin) cl.push('<a class="btn" href="' + esc(L.linkedin) + '" target="_blank" rel="noopener">LinkedIn \u2197</a>');
  if (L.github) cl.push('<a class="btn" href="' + esc(L.github) + '" target="_blank" rel="noopener">GitHub \u2197</a>');
  set("contactLinks", cl.join(""));

  /* =========================================================
     1b. Reactive letters — hero name, headings, chips, tags
     react to the cursor with a small magnetic lift + glow.
     ========================================================= */
  var hoverCapable = window.matchMedia("(hover: hover)").matches;

  function splitLetters(node) {
    if (!node || node.dataset.split) return;
    // Touch phones and reduced-motion users get plain text: it wraps naturally
    // and there is no cursor to react to.
    if (reduceMotion || !hoverCapable) return;
    var text = node.textContent;
    if (!text || !text.trim()) return;
    node.dataset.split = "1";
    var srText = [].slice.call(node.childNodes).map(function (c) {
      return c.nodeType === 1 && c.tagName === "BR" ? " " : c.textContent;
    }).join("");

    var visual = document.createElement("span");
    visual.className = "letters";
    visual.setAttribute("aria-hidden", "true");

    // Walk the original children so <br> line breaks survive, and keep
    // real (breakable) spaces between words so headings can wrap.
    [].slice.call(node.childNodes).forEach(function (child) {
      if (child.nodeType === 1 && child.tagName === "BR") {
        visual.appendChild(document.createElement("br"));
        return;
      }
      (child.textContent || "").split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { visual.appendChild(document.createTextNode(" ")); return; }
        var word = document.createElement("span");
        word.className = "word";
        part.split("").forEach(function (ch) {
          var s = document.createElement("span");
          s.className = "lt";
          s.textContent = ch;
          word.appendChild(s);
        });
        visual.appendChild(word);
      });
    });

    var sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = srText;

    node.textContent = "";
    node.appendChild(visual);
    node.appendChild(sr);

    var letters = [].slice.call(visual.querySelectorAll(".lt"));
    node.addEventListener("mousemove", function (e) {
      var radius = 85;
      letters.forEach(function (lt) {
        var r = lt.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx = e.clientX - cx, dy = e.clientY - cy;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < radius) {
          var f = 1 - dist / radius;
          lt.style.transform = "translateY(" + (-f * 9).toFixed(1) + "px) scale(" + (1 + f * 0.3).toFixed(2) + ")";
          lt.style.color = "#fff";
          lt.style.textShadow = "0 0 " + (f * 16).toFixed(0) + "px rgba(94,159,232," + (f * 0.85).toFixed(2) + ")";
        } else {
          lt.style.transform = "";
          lt.style.color = "";
          lt.style.textShadow = "";
        }
      });
    });
    node.addEventListener("mouseleave", function () {
      letters.forEach(function (lt) {
        lt.style.transform = "";
        lt.style.color = "";
        lt.style.textShadow = "";
      });
    });
  }

  [el("heroName")].concat([].slice.call(document.querySelectorAll(".h2")))
    .forEach(splitLetters);
  [].slice.call(document.querySelectorAll(".chips li, .card__tags li"))
    .forEach(splitLetters);

  /* small 3D tilt + spotlight for chips, tags, skill cards, buttons */
  function addSpotlightTilt(nodes, strength) {
    if (reduceMotion || !hoverCapable) return;
    nodes.forEach(function (node) {
      node.addEventListener("mousemove", function (e) {
        var r = node.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        node.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        node.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        node.style.transform =
          "perspective(400px) rotateY(" + ((px - 0.5) * strength).toFixed(2) + "deg) " +
          "rotateX(" + ((0.5 - py) * strength).toFixed(2) + "deg) translateZ(2px)";
      });
      node.addEventListener("mouseleave", function () { node.style.transform = ""; });
    });
  }
  addSpotlightTilt([].slice.call(document.querySelectorAll(".chips li")), 16);
  addSpotlightTilt([].slice.call(document.querySelectorAll(".card__tags li")), 10);
  addSpotlightTilt([].slice.call(document.querySelectorAll(".skillcard")), 5);
  addSpotlightTilt([].slice.call(document.querySelectorAll(".btn")), 7);

  /* ambient glow that trails the cursor, blooms over interactive words */
  if (!reduceMotion && hoverCapable) {
    var glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);
    var gx = 0, gy = 0, tgx = 0, tgy = 0;
    window.addEventListener("mousemove", function (e) {
      tgx = e.clientX; tgy = e.clientY;
      glow.classList.add("is-active");
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () {
      glow.classList.remove("is-active");
    });
    var bloomSel = "a, button, .chips li, .card, .card__tags li, .skillcard, .btn";
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest && e.target.closest(bloomSel)) glow.classList.add("is-big");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest && e.target.closest(bloomSel)) glow.classList.remove("is-big");
    });
    (function trail() {
      gx += (tgx - gx) * 0.18;
      gy += (tgy - gy) * 0.18;
      glow.style.left = gx + "px";
      glow.style.top = gy + "px";
      requestAnimationFrame(trail);
    })();
  }

  /* =========================================================
     2. Reveal on scroll
     ========================================================= */
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (n) { n.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sibs = [].slice.call(e.target.parentNode.children).filter(function (n) {
          return n.classList.contains("reveal");
        });
        var idx = Math.max(0, sibs.indexOf(e.target));
        e.target.style.transitionDelay = Math.min(idx * 70, 350) + "ms";
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    reveals.forEach(function (n) { io.observe(n); });
  }

  /* =========================================================
     3. Nav state
     ========================================================= */
  var nav = document.querySelector(".nav");
  var navLinks = [].slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    nav.classList.toggle("is-stuck", y > 12);
    var active = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.4) active = i;
    });
    navLinks.forEach(function (a, i) { a.classList.toggle("is-active", i === active); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =========================================================
     3b. Continuous scroll-linked 3D depth
     Skill cards and timeline dots gently rotate in 3D space as
     they pass through the viewport — not just a one-time reveal.
     ========================================================= */
  if (!reduceMotion && window.innerWidth > 700) {
    var depthEls = [].slice.call(document.querySelectorAll(".skillcard, .tl, .about"));
    var depthTicking = false;
    function applyScrollDepth() {
      var vh = window.innerHeight;
      depthEls.forEach(function (node) {
        // don't fight the entrance reveal animation before it has played
        if (node.classList.contains("reveal") && !node.classList.contains("is-in")) return;
        var r = node.getBoundingClientRect();
        var center = r.top + r.height / 2;
        var norm = Math.max(-1, Math.min(1, (center - vh / 2) / (vh / 2)));
        var rot = (norm * -7).toFixed(2);
        var lift = (Math.abs(norm) * -6).toFixed(1);
        node.style.transform = "perspective(1000px) rotateX(" + rot + "deg) translateZ(" + lift + "px)";
      });
      depthTicking = false;
    }
    window.addEventListener("scroll", function () {
      if (!depthTicking) {
        requestAnimationFrame(applyScrollDepth);
        depthTicking = true;
      }
    }, { passive: true });
    applyScrollDepth();
  }

  /* =========================================================
     4. 3D card tilt (pointer only)
     ========================================================= */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    [].slice.call(document.querySelectorAll(".card")).forEach(function (card) {
      card.addEventListener("mousemove", function (ev) {
        var r = card.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width;
        var py = (ev.clientY - r.top) / r.height;
        card.style.transform =
          "rotateY(" + (px - 0.5) * 11 + "deg) rotateX(" + (0.5 - py) * 11 + "deg) translateZ(8px)";
        card.querySelector(".card__glow").style.setProperty("--mx", px * 100 + "%");
        card.querySelector(".card__glow").style.setProperty("--my", py * 100 + "%");
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* =========================================================
     5. The 3D scene — hand-rolled perspective renderer
        Layers: starfield, glowing particle wave, orbiting sphere
     ========================================================= */
  var canvas = el("scene");
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  var FOV = 620;

  var small = window.innerWidth < 700;
  var STEP = small ? 4.0 : 3.0;         // grid density
  var SPAN = 66;                        // half-width of the wave
  var DEPTH = small ? 96 : 128;         // how far the wave runs
  var CAM_Y = 17;                       // camera height above the wave
  var NEAR = 16;                        // nearest wave row (keeps foreground dots small)
  var STAR_N = small ? 150 : 300;

  var stars = [];
  for (var i = 0; i < STAR_N; i++) {
    stars.push({
      x: (Math.random() - 0.5) * 320,
      y: (Math.random() - 0.15) * 150,
      z: 20 + Math.random() * 320,
      r: Math.random()
    });
  }

  // Fibonacci sphere for the hero orb
  var orb = [];
  var ORB_N = small ? 130 : 240;
  for (var k = 0; k < ORB_N; k++) {
    var t = (k + 0.5) / ORB_N;
    var phi = Math.acos(1 - 2 * t);
    var theta = Math.PI * (1 + Math.sqrt(5)) * k;
    orb.push({
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta)
    });
  }

  var lastW = 0, lastH = 0;
  function resize(force) {
    var w = window.innerWidth, h = window.innerHeight;
    // Mobile browsers fire "resize" whenever the address bar slides in or out.
    // Ignore small height-only changes so the canvas isn't reset mid-scroll.
    if (force !== true && w === lastW && Math.abs(h - lastH) < 160) return;
    lastW = w; lastH = h;
    DPR = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    W = w;
    H = h;
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize(true);
  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", function () {
    setTimeout(function () { resize(true); }, 250);
  });

  var mx = 0, my = 0, tmx = 0, tmy = 0;
  window.addEventListener("mousemove", function (e) {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function scrollProgress() {
    var max = document.body.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, (window.pageYOffset || 0) / max));
  }

  var curFOV = FOV;
  function project(x, y, z, yaw, cy) {
    // yaw rotation around the Y axis, then perspective divide
    var cos = Math.cos(yaw), sin = Math.sin(yaw);
    var rx = x * cos - z * sin;
    var rz = x * sin + z * cos;
    if (rz < 6) return null;
    var s = curFOV / rz;
    return { sx: W * 0.5 + rx * s, sy: H * 0.5 - (y - cy) * s, s: s, z: rz };
  }

  function dot(sx, sy, radius, color, alpha) {
    if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) return;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(sx, sy, radius, 0, 6.2832);
    ctx.fill();
  }

  var start = performance.now();

  function frame(now) {
    var time = reduceMotion ? 1.2 : (now - start) / 1000;
    var sp = scrollProgress();

    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;

    var yaw = mx * 0.10 + sp * 0.5;
    var camY = CAM_Y + my * 3 + sp * 42;
    curFOV = FOV + sp * 320;              // "flying forward" zoom as you scroll

    ctx.clearRect(0, 0, W, H);

    /* --- starfield --- */
    ctx.globalCompositeOperation = "source-over";
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var p = project(st.x, st.y + 40, st.z, yaw * 0.35, camY * 0.25);
      if (!p) continue;
      var tw = 0.35 + 0.45 * Math.abs(Math.sin(time * 0.7 + st.r * 9));
      var sr = Math.min(1.8, Math.max(0.5, 1.5 * st.r * p.s * 0.35));
      dot(p.sx, p.sy, sr, "#ffffff", tw * (0.5 - st.z / 900));
    }

    /* --- glowing particle wave --- */
    ctx.globalCompositeOperation = "lighter";
    var phase = time * 0.55 + sp * 5.0;
    for (var z = NEAR; z < DEPTH; z += STEP) {
      var fade = 1 - (z - NEAR) / (DEPTH - NEAR);
      if (fade <= 0.02) continue;
      var nearFade = Math.min(1, (z - NEAR) / 22 + 0.25);
      for (var x = -SPAN; x <= SPAN; x += STEP) {
        var h =
          Math.sin(x * 0.10 + phase) * 2.5 +
          Math.sin(z * 0.16 - phase * 0.8) * 2.3 +
          Math.sin((x + z) * 0.05 + phase * 0.4) * 1.4;

        var pp = project(x, h, z, yaw, camY);
        if (!pp) continue;

        var lift = (h + 6) / 12;                       // 0..1 by crest height
        var a = Math.pow(fade, 1.4) * (0.26 + lift * 0.72) * nearFade;
        if (a < 0.015) continue;

        var col = lift > 0.62 ? "#A78BFA" : lift > 0.34 ? "#5E9FE8" : "#2F5C8F";
        var r = Math.min(2.6, Math.max(0.45, pp.s * (0.14 + lift * 0.16)));
        dot(pp.sx, pp.sy, r, col, Math.min(a, 0.9));

        if (lift > 0.86 && fade > 0.45) {
          dot(pp.sx, pp.sy, r * 3.2, "#4FD1E0", 0.06 * fade * nearFade);
        }
      }
    }

    /* --- hero orb (fades out as you scroll) --- */
    var orbVis = Math.max(0, 1 - sp * 3.2);
    if (orbVis > 0.01) {
      var oy = time * 0.32, ox = time * 0.2;
      var cosY = Math.cos(oy), sinY = Math.sin(oy);
      var cosX = Math.cos(ox), sinX = Math.sin(ox);
      var R = small ? 7.5 : 10;
      var CX = small ? 0 : 24, CY = 15 + Math.sin(time * 0.6) * 0.8, CZ = 52;
      for (var o = 0; o < orb.length; o++) {
        var v = orb[o];
        var x1 = v.x * cosY - v.z * sinY;
        var z1 = v.x * sinY + v.z * cosY;
        var y1 = v.y * cosX - z1 * sinX;
        var z2 = v.y * sinX + z1 * cosX;
        var po = project(CX + x1 * R, CY + y1 * R, CZ + z2 * R, yaw, camY);
        if (!po) continue;
        var front = (z2 + 1) / 2;                       // 1 = far side
        dot(po.sx, po.sy, Math.min(3.4, Math.max(0.5, po.s * 0.32)), front < 0.5 ? "#4FD1E0" : "#5E9FE8",
          orbVis * (0.16 + (1 - front) * 0.5));
      }
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    if (!reduceMotion) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
