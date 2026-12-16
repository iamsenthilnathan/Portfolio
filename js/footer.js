// Senthil Nathan: Curtain-Reveal Footer: Depth Shadow & Interactive Morphing Polygon
(function () {
  var footer = document.getElementById("contact");
  if (!footer) return;

  var shadowEl = document.getElementById("sn-footer-shadow");
  var polyPath = document.getElementById("sn-footer-poly");
  var wordmarkWrap = document.getElementById("sn-footer-wordmark");
  var curtainEl = document.getElementById("capabilities") || document.getElementById("story") || document.getElementById("featured");
  var copyBtn = document.getElementById("sn-copy-email");

  if (copyBtn) {
    var resetTimer;
    function manualCopy() {
      var range = document.createRange();
      range.selectNodeContents(copyBtn);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyBtn.title = "Copy the selected address or use the email link";
    }
    var origEmail = copyBtn.textContent;
    copyBtn.addEventListener("click", function () {
      if (!navigator.clipboard || !navigator.clipboard.writeText) return manualCopy();
      navigator.clipboard.writeText(origEmail.trim()).then(function () {
        clearTimeout(resetTimer);
        copyBtn.textContent = "Copied \u2713";
        resetTimer = setTimeout(function () { copyBtn.textContent = origEmail; }, 1800);
      }).catch(manualCopy);
    });
  }

  // --------------------------------------------------------------------------
  // 1. Sticky Curtain Reveal Depth Shadow (Fades out as Archive lifts)
  // --------------------------------------------------------------------------
  function updateCurtainShadow() {
    if (!shadowEl || !curtainEl) return;
    if (window.innerWidth <= 768 || window.innerHeight < 600) {
      shadowEl.style.opacity = "0";
      return;
    }
    var curtainRect = curtainEl.getBoundingClientRect();
    var footerH = Math.max(1, footer.offsetHeight);
    var exposed = Math.max(0, Math.min(footerH, window.innerHeight - curtainRect.bottom));
    var ratio = exposed / footerH; // 0 = hidden under curtain, 1 = fully revealed
    var opacity = Math.max(0, 0.52 * (1 - ratio));
    shadowEl.style.opacity = opacity.toFixed(3);
  }

  window.addEventListener("scroll", function () {
    requestAnimationFrame(updateCurtainShadow);
  }, { passive: true });
  window.addEventListener("resize", updateCurtainShadow);
  updateCurtainShadow();

  // --------------------------------------------------------------------------
  // 3. Smooth Parametric Polygon Morph (Diamond -> Pentagon -> Hexagon -> Octagon -> Dodecagon)
  // --------------------------------------------------------------------------
  if (polyPath) {
    var SAMPLES = 48;
    var STAGES = [4, 5, 6, 7, 8, 12];
    var morphClock = 0;
    var rotDeg = 0;
    var isHovered = false;
    var boostSpeed = 0;

    // Sample a regular N-gon contour at a given normalized angle t in [0, 2*PI)
    function sampleNgon(sides, radius, theta) {
      var sector = (Math.PI * 2) / sides;
      var half = sector * 0.5;
      var local = ((theta % sector) + sector) % sector - half;
      var r = (radius * Math.cos(half)) / Math.cos(local);
      return {
        x: 60 + r * Math.cos(theta),
        y: 60 + r * Math.sin(theta)
      };
    }

    function buildMorphPath(sidesA, sidesB, mix, radius, rotRad) {
      var d = "";
      for (var i = 0; i < SAMPLES; i++) {
        var theta = (i / SAMPLES) * Math.PI * 2;
        var pA = sampleNgon(sidesA, radius, theta);
        var pB = sampleNgon(sidesB, radius, theta);
        var px = pA.x + (pB.x - pA.x) * mix;
        var py = pA.y + (pB.y - pA.y) * mix;
        // Smooth ease radius scale
        d += (i === 0 ? "M" : "L") + px.toFixed(2) + " " + py.toFixed(2);
      }
      polyPath.setAttribute("d", d + "Z");
      polyPath.setAttribute("transform", "rotate(" + rotRad.toFixed(2) + " 60 60)");
    }

    if (wordmarkWrap) {
      wordmarkWrap.addEventListener("pointerenter", function () {
        isHovered = true;
      });
      wordmarkWrap.addEventListener("pointerleave", function () {
        isHovered = false;
      });
      wordmarkWrap.addEventListener("click", function () {
        morphClock += 1;
        boostSpeed = 2.4;
      });
    }

    var lastTick = performance.now();
    var smoothHover = 0;
    var animating = false;
    function tickPoly(now) {
      if (!animating) return;
      var dt = Math.max(0, Math.min(0.05, (now - lastTick) / 1000));
      lastTick = now;

      smoothHover += ((isHovered ? 1 : 0) - smoothHover) * Math.min(1, dt * 8);
      boostSpeed = Math.max(0, boostSpeed - dt * 2.8);

      morphClock = Math.max(0, morphClock + dt * (0.42 + smoothHover * 0.65 + boostSpeed));
      rotDeg = (rotDeg + dt * (18 + smoothHover * 48 + boostSpeed * 90)) % 360;

      var idxA = ((Math.floor(morphClock) % STAGES.length) + STAGES.length) % STAGES.length;
      var idxB = (idxA + 1) % STAGES.length;
      var frac = morphClock - Math.floor(morphClock);
      // Smoothstep easing between polygon shapes
      var mix = frac * frac * (3 - 2 * frac);
      var radius = 38 + smoothHover * 5;

      buildMorphPath(STAGES[idxA], STAGES[idxB], mix, radius, rotDeg);
      requestAnimationFrame(tickPoly);
    }
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !animating) {
          animating = true;
          requestAnimationFrame(tickPoly);
        } else if (!entries[0].isIntersecting) animating = false;
      });
      observer.observe(wordmarkWrap);
    } else {
      animating = true;
      requestAnimationFrame(tickPoly);
    }
  }
})();
