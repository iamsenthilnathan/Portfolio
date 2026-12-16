// Senthil Nathan: Featured Work 3D Choreography & Global Adaptive Morphing Pointer
(function () {
  // --------------------------------------------------------------------------
  // 1. Global Morphing Polygon Pointer (Replaces OS Cursor & Adapts Color)
  // --------------------------------------------------------------------------
  var pointerEl = document.getElementById("sn-pointer");
  var pointerPoly = document.getElementById("sn-pointer-poly");
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (pointerEl && pointerPoly && finePointer) {
    var cursorX = Math.round(window.innerWidth * 0.5);
    var cursorY = Math.round(window.innerHeight * 0.4);
    var targetX = cursorX;
    var targetY = cursorY;
    var ready = false;
    var polyStages = [4, 5, 6, 7, 8, 12];
    var polyClock = 0;
    var rotDeg = 0;
    var lastFrame = performance.now();
    var lastToneCheck = 0;
    var imgSampleCache = new WeakMap();

    function getImgSampleCanvas(img) {
      if (!img.complete || !img.naturalWidth || !img.naturalHeight) return null;
      var cached = imgSampleCache.get(img);
      if (cached) return cached;
      try {
        var c = document.createElement("canvas");
        c.width = 64;
        c.height = 64;
        var ctx = c.getContext("2d", { willReadFrequently: true });
        var nw = img.naturalWidth;
        var nh = img.naturalHeight;
        var scale = Math.max(64 / nw, 64 / nh);
        var dw = nw * scale;
        var dh = nh * scale;
        ctx.drawImage(img, (64 - dw) * 0.5, (64 - dh) * 0.5, dw, dh);
        ctx.getImageData(0, 0, 1, 1);
        imgSampleCache.set(img, c);
        return c;
      } catch {
        return null;
      }
    }

    function parseRgb(str) {
      if (!str || str === "transparent" || str === "none") return null;
      var m = str.match(/rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,\/]\s*([\d.]+))?/i);
      if (!m) return null;
      var a = m[4] !== undefined ? parseFloat(m[4]) : 1;
      if (a < 0.35) return null;
      return { r: parseFloat(m[1]), g: parseFloat(m[2]), b: parseFloat(m[3]), a: a };
    }

    function hexToRgb(hex) {
      if (!hex || hex.charAt(0) !== "#") return null;
      var clean = hex.slice(1);
      if (clean.length === 3) clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
      if (clean.length !== 6) return null;
      return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16),
        a: 1
      };
    }

    function sampleCanvasPixel(canvas, clientX, clientY) {
      try {
        var rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        var u = (clientX - rect.left) / rect.width;
        var v = (clientY - rect.top) / rect.height;
        var px = Math.max(0, Math.min(canvas.width - 1, Math.floor(u * canvas.width)));
        var py = Math.max(0, Math.min(canvas.height - 1, Math.floor(v * canvas.height)));
        var ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return null;
        var data = ctx.getImageData(px, py, 1, 1).data;
        if (data[3] < 90) return null;
        return { r: data[0], g: data[1], b: data[2], a: data[3] / 255 };
      } catch {
        return null;
      }
    }

    function sampleImagePixel(img, clientX, clientY) {
      var c = getImgSampleCanvas(img);
      if (!c) return null;
      try {
        var rect = img.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        var u = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width));
        var v = Math.max(0, Math.min(0.999, (clientY - rect.top) / rect.height));
        var px = Math.floor(u * 64);
        var py = Math.floor(v * 64);
        var data = c.getContext("2d").getImageData(px, py, 1, 1).data;
        return { r: data[0], g: data[1], b: data[2], a: 1 };
      } catch {
        return null;
      }
    }

    function sampleBackgroundAt(x, y) {
      var stack = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
      for (var i = 0; i < stack.length; i++) {
        var el = stack[i];
        if (!el || el === pointerEl || (el.closest && el.closest(".sn-pointer"))) continue;
        if (el.id === "sn-grain" || el.id === "boot-dither" || el.classList.contains("sn-proj__scrim")) continue;

        var tag = el.tagName;
        if (tag === "CANVAS") {
          var cPix = sampleCanvasPixel(el, x, y);
          if (cPix) return cPix;
        }
        if (tag === "IMG") {
          var iPix = sampleImagePixel(el, x, y);
          if (iPix) return iPix;
        }
        if (tag === "path" || tag === "rect" || tag === "circle" || tag === "polygon") {
          var fill = el.getAttribute("fill");
          var svgRgb = fill ? (hexToRgb(fill) || parseRgb(fill)) : null;
          if (svgRgb) return svgRgb;
        }
        if (el.classList && el.classList.contains("sn-btn") && el.matches(":hover")) {
          return { r: 0, g: 51, b: 255, a: 1 };
        }
        var cs = window.getComputedStyle(el);
        var bg = parseRgb(cs.backgroundColor);
        if (bg) return bg;
      }
      return document.body.classList.contains("is-featured-dark")
        ? { r: 20, g: 21, b: 25, a: 1 }
        : { r: 255, g: 255, b: 255, a: 1 };
    }

    function classifyTone(rgb) {
      if (!rgb) return "light";
      var r = rgb.r, g = rgb.g, b = rgb.b;
      if (b > 170 && r < 70 && g < 110) return "cobalt";
      if (r > 155 && g > 205 && b < 90) return "lime";
      var lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      return lum < 0.46 ? "dark" : "light";
    }

    function updateCursorTone(x, y) {
      var tone = classifyTone(sampleBackgroundAt(x, y));
      if (pointerEl.getAttribute("data-tone") !== tone) {
        pointerEl.setAttribute("data-tone", tone);
      }
    }

    function sampleNgon(sides, radius, theta) {
      var sector = (Math.PI * 2) / sides;
      var half = sector * 0.5;
      var local = ((theta % sector) + sector) % sector - half;
      var r = (radius * Math.cos(half)) / Math.cos(local);
      return { x: 30 + r * Math.cos(theta), y: 30 + r * Math.sin(theta) };
    }

    function updateCursorPoly(dt) {
      var speed = pointerEl.classList.contains("is-card") ? 1.15 : pointerEl.classList.contains("is-link") ? 0.85 : 0.45;
      polyClock = Math.max(0, polyClock + dt * speed);
      rotDeg = (rotDeg + dt * (24 + speed * 42)) % 360;

      var idxA = ((Math.floor(polyClock) % polyStages.length) + polyStages.length) % polyStages.length;
      var idxB = (idxA + 1) % polyStages.length;
      var frac = polyClock - Math.floor(polyClock);
      var mix = frac * frac * (3 - 2 * frac);

      var d = "";
      var samples = 36;
      var radius = 20;
      for (var i = 0; i < samples; i++) {
        var theta = (i / samples) * Math.PI * 2;
        var pA = sampleNgon(polyStages[idxA] || 4, radius, theta);
        var pB = sampleNgon(polyStages[idxB] || 5, radius, theta);
        var px = pA.x + (pB.x - pA.x) * mix;
        var py = pA.y + (pB.y - pA.y) * mix;
        d += (i === 0 ? "M" : "L") + px.toFixed(2) + " " + py.toFixed(2);
      }
      pointerPoly.setAttribute("d", d + "Z");
      pointerPoly.setAttribute("transform", "rotate(" + rotDeg.toFixed(2) + " 30 30)");
    }

    pointerEl.style.transform = "translate3d(" + cursorX + "px," + cursorY + "px,0)";
    pointerEl.setAttribute("data-tone", "light");
    pointerEl.classList.add("is-ready");
    updateCursorPoly(0);

    function onPointerUpdate(e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      lastMove = performance.now();
      targetX = e.clientX;
      targetY = e.clientY;
      if (!ready) {
        ready = true;
        cursorX = targetX;
        cursorY = targetY;
      }
      pointerEl.classList.add("is-ready");
      var el = e.target;
      var overCard = !!(el && el.closest && el.closest(".sn-proj"));
      var overLink = !overCard && !!(el && el.closest && el.closest("a, button, .sn-row"));
      pointerEl.classList.toggle("is-card", overCard);
      pointerEl.classList.toggle("is-link", overLink);
      if (!cursorFrame) cursorFrame = requestAnimationFrame(tickCursor);
    }

    window.addEventListener("pointermove", onPointerUpdate, { passive: true });
    document.addEventListener("mouseleave", function () {
      pointerEl.classList.remove("is-ready");
      ready = false;
    });

    var cursorFrame = 0, lastMove = 0;
    function tickCursor(now) {
      cursorFrame = 0;
      if (!ready) return;
      var dt = Math.max(0, Math.min(0.05, (now - lastFrame) / 1000));
      lastFrame = now;
      cursorX += (targetX - cursorX) * Math.min(1, dt * 36);
      cursorY += (targetY - cursorY) * Math.min(1, dt * 36);
      pointerEl.style.transform = "translate3d(" + cursorX.toFixed(1) + "px," + cursorY.toFixed(1) + "px,0)";
      updateCursorPoly(dt);
      if (ready && now - lastToneCheck > 90) {
        lastToneCheck = now;
        updateCursorTone(targetX, targetY);
      }
      if (Math.abs(targetX - cursorX) + Math.abs(targetY - cursorY) > 0.1 || now - lastMove < 180) cursorFrame = requestAnimationFrame(tickCursor);
    }
  }

  // --------------------------------------------------------------------------
  // 2. Featured Work 3D Choreography (Runs Across Both Desktop & Mobile)
  // --------------------------------------------------------------------------
  var section = document.getElementById("featured");
  if (!section) return;

  var grainCanvas = document.getElementById("sn-grain");
  var grainCtx = grainCanvas ? grainCanvas.getContext("2d") : null;
  var grainBuffer = null;
  var grainPixels = null;

  var stickyEl = document.getElementById("sn-featured-sticky");
  var cardNodes = Array.from(document.querySelectorAll(".sn-proj"));
  var stageEl = document.getElementById("sn-projects-list");
  var endCtaEl = document.getElementById("sn-end-cta");
  var endCtaLink = endCtaEl ? endCtaEl.querySelector("a") : null;

  var flankGrid = document.getElementById("sn-flank-grid");
  var flankNum = document.getElementById("sn-flank-num");
  var flankTeam = document.getElementById("sn-flank-team");
  var flankTitle = document.getElementById("sn-flank-title");
  var flankDecision = document.getElementById("sn-flank-decision");
  var metaRole = document.getElementById("sn-meta-role");
  var metaType = document.getElementById("sn-meta-type");
  var flankLink = document.getElementById("sn-flank-link");

  var PROJECT_DETAILS = [
    {
      num: "01 / 04",
      team: "Independent",
      title: "Amends.",
      decision: "I placed a pre-purchase spend simulator directly beneath safe-to-spend so people see the daily cost before buying.",
      role: "Product & UX Designer",
      type: "Personal Finance \u00b7 Android",
      href: "/case/amends"
    },
    {
      num: "02 / 04",
      team: "ZeroMoblt",
      title: "Heroh.",
      decision: "I put the next stop and student check-in on one screen so drivers can see what to do when they arrive.",
      role: "Product Designer",
      type: "Driver Mobile App \u00b7 Field Ops",
      href: "/case/heroh"
    },
    {
      num: "03 / 04",
      team: "Sri Krishna Textile",
      title: "Ledgerly.",
      decision: "I built a billing workspace that carries challan references and calculated roll weights through to the printed invoice.",
      role: "Product Designer & AI-assisted Developer",
      type: "Textile Billing · Live Product",
      href: "/case/ledgerly"
    },
    {
      num: "04 / 04",
      team: "Personal project \u00b7 AI",
      title: "Circle.",
      decision: "I designed Kin to help friends answer an awkward question: was that payment a gift, or does someone expect it back?",
      role: "Product & AI Designer",
      type: "Fintech + AI",
      href: "/case/circle"
    }
  ];

  var currentIdx = -1;
  var switchTimer = null;
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function syncFlanks(idx) {
    if (idx === currentIdx || !PROJECT_DETAILS[idx]) return;
    var first = currentIdx === -1;
    currentIdx = idx;
    var item = PROJECT_DETAILS[idx];

    function apply() {
      if (flankNum) flankNum.textContent = item.num;
      if (flankTeam) flankTeam.textContent = item.team;
      if (flankTitle) flankTitle.textContent = item.title;
      if (flankDecision) flankDecision.textContent = item.decision;
      if (metaRole) metaRole.textContent = item.role;
      if (metaType) metaType.textContent = item.type;
      if (flankLink) flankLink.setAttribute("href", item.href);
    }

    if (first || !flankGrid) {
      apply();
      return;
    }
    clearTimeout(switchTimer);
    flankGrid.classList.add("is-switching");
    if (stickyEl) stickyEl.classList.add("is-switching");
    switchTimer = setTimeout(function () {
      apply();
      flankGrid.classList.remove("is-switching");
      if (stickyEl) stickyEl.classList.remove("is-switching");
    }, 95);
  }

  function sizeGrain() {
    if (!grainCanvas || !grainCtx) return;
    var w = Math.min(640, Math.round(window.innerWidth / 2));
    var h = Math.min(400, Math.round(window.innerHeight / 2));
    grainCanvas.width = w;
    grainCanvas.height = h;
    grainBuffer = grainCtx.createImageData(w, h);
    grainPixels = new Uint32Array(grainBuffer.data.buffer);
  }

  var grainSeed = 0x9e3779b9;
  var lastGrain = -Infinity;
  function renderGrain() {
    if (!grainCtx || !grainBuffer || !grainPixels || !section.classList.contains("is-inview")) return;
    // Sample by elapsed time so high-refresh screens do not multiply the cost.
    var x = grainSeed;
    for (var i = 0; i < grainPixels.length; i++) {
      x ^= x << 13;
      x ^= x >>> 17;
      x ^= x << 5;
      var s = x & 0xff;
      grainPixels[i] = (12 << 24) | (s << 16) | (s << 8) | s;
    }
    grainSeed = x;
    grainCtx.putImageData(grainBuffer, 0, 0);
  }

  function syncTrackHeight() {
    var factor = window.innerWidth <= 768 ? 0.72 : 0.86;
    section.style.height = Math.round(cardNodes.length * window.innerHeight * factor + window.innerHeight * 0.35) + "px";
  }

  function updateChoreography() {
    var rect = section.getBoundingClientRect();
    var vh = window.innerHeight;
    var inView = rect.top < vh * 1.15 && rect.bottom > -vh * 0.15;
    section.classList.toggle("is-inview", inView);

    grainVisible = rect.top < vh - 1 && rect.bottom > 0;
    if (grainVisible && grainCanvas && !grainRequest) {
      if (!grainBuffer) sizeGrain();
      grainRequest = requestAnimationFrame(grainLoop);
    }
    if (!inView) {
      document.body.classList.remove("is-featured-dark");
      return;
    }

    var dominant = rect.top <= vh * 0.25 && rect.bottom >= vh * 0.55;
    document.body.classList.toggle("is-featured-dark", dominant);

    var exitFade = rect.bottom < vh ? clamp01((rect.bottom - vh * 0.55) / (vh * 0.42)) : 1;
    if (flankGrid) flankGrid.style.opacity = flankGrid.classList.contains("is-switching") ? "0.25" : exitFade.toFixed(3);
    if (stageEl) stageEl.style.opacity = exitFade.toFixed(3);

    var count = cardNodes.length;
    var maxScroll = Math.max(1, section.offsetHeight - vh);
    var scrolledInside = clamp01(-rect.top / maxScroll);
    var pos = scrolledInside * (count - 0.65);
    var preEnter = clamp01(1 - Math.max(0, rect.top) / (0.62 * vh));

    var baseW = cardNodes[0] ? cardNodes[0].offsetWidth || 240 : 240;
    var baseH = cardNodes[0] ? cardNodes[0].offsetHeight || 320 : 320;
    var mobile = window.innerWidth <= 768;
    var activeZeroIdx = 0;

    cardNodes.forEach(function (el, i) {
      var re = i === 0 ? preEnter : clamp01((pos - (i - 0.75)) / 0.8);
      var ex = clamp01((pos - (i + 0.25)) / 0.8);

      var scale = re + ex;
      var sideX = i % 2 === 0 ? -1 : 1;
      var sideY = -1;
      var moveX = baseW * sideX * ex * (mobile ? 0.75 : 0.92);
      var moveY = baseH * sideY * ex * (mobile ? 0.65 : 0.82);
      var rotX = (mobile ? 24 : 33) * sideY * ex;
      var rotY = (mobile ? 24 : 33) * sideX * ex;

      if (re > 0.35 && ex < 0.72) activeZeroIdx = i;

      var visible = re > 0.008 && ex < 0.995;
      el.style.visibility = visible ? "visible" : "hidden";
      el.style.pointerEvents = re > 0.45 && ex < 0.35 ? "auto" : "none";
      el.style.zIndex = String(40 - i);
      el.style.opacity = ex > 0.82 ? String(clamp01((1 - ex) / 0.18)) : "1";
      el.style.transform =
        "perspective(1150px) " +
        "translate3d(" + moveX.toFixed(1) + "px," + moveY.toFixed(1) + "px,0) " +
        "rotateX(" + rotX.toFixed(2) + "deg) " +
        "rotateY(" + rotY.toFixed(2) + "deg) " +
        "scale(" + scale.toFixed(4) + ")";

      var img = el.querySelector(".sn-proj__img");
      if (img) {
        var focusZoom = parseFloat(el.dataset.zoom || "1.16");
        var curZoom = focusZoom + (1 - re) * 0.2;
        img.style.transform = "scale(" + curZoom.toFixed(3) + ")";
      }

      el.classList.toggle("is-active", re >= 0.55 && ex <= 0.04);
    });

    syncFlanks(activeZeroIdx);

    if (endCtaEl) {
      var showEndCta = activeZeroIdx === count - 1 && exitFade > 0.35;
      endCtaEl.classList.toggle("is-visible", showEndCta);
      endCtaEl.setAttribute("aria-hidden", showEndCta ? "false" : "true");
      if (endCtaLink) endCtaLink.setAttribute("tabindex", showEndCta ? "0" : "-1");
    }
  }

  syncTrackHeight();

  var grainRequest = 0, grainVisible = false;
  function grainLoop(now) {
    grainRequest = 0;
    if (!grainVisible) return;
    if (now - lastGrain >= 80) {
      renderGrain();
      lastGrain = now;
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      grainRequest = requestAnimationFrame(grainLoop);
  }

  updateChoreography();
  window.addEventListener("scroll", function () {
    requestAnimationFrame(updateChoreography);
  }, { passive: true });
  window.addEventListener("resize", function () {
    if (grainBuffer) sizeGrain();
    syncTrackHeight();
    updateChoreography();
  });
})();
