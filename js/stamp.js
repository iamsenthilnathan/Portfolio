// Senthil Nathan: Realistic Personal Rubber Stamp (7-Press Natural Ink Fade + Photo Stamping + Audio)
(function () {
  var storySection = document.getElementById("story");
  var stampLayer = document.getElementById("stamp-layer");
  var inkPadBtn = document.getElementById("sn-stamp");
  var padLine1 = document.getElementById("pad-line1");
  var padLine2 = document.getElementById("pad-line2");
  var stampCursor = document.getElementById("stamp-cursor");
  var cursorPreview = document.getElementById("stamp-cursor-preview");
  var cursorMeter = document.getElementById("stamp-cursor-meter");
  var activeNote = document.getElementById("stamp-active-note");
  var guideText = document.getElementById("stamp-guide-text");
  var inkMeter = document.getElementById("ink-meter");
  var muteBtn = document.getElementById("stamp-mute");
  var clearBtn = document.getElementById("stamp-clear");
  var closeBtn = document.getElementById("stamp-close");

  if (!storySection || !stampLayer || !inkPadBtn) return;

  var PERSONAL_STAMPS = [
    { line1: "CHRONICALLY", line2: "CURIOUS", top: "SENTHIL NATHAN \u2022 CBE", bot: "PRODUCT \u2022 DESIGN", blink: false },
    { line1: "ROMANTICISES", line2: "THE ORDINARY", top: "SENTHIL NATHAN \u2022 CBE", bot: "PRODUCT \u2022 DESIGN", blink: true },
    { line1: "QUESTIONABLE", line2: "SLEEP SCHEDULES", top: "SENTHIL NATHAN \u2022 CBE", bot: "PRODUCT \u2022 DESIGN", blink: false },
    { line1: "BATMAN", line2: "AFTER HOURS", top: "SENTHIL NATHAN \u2022 CBE", bot: "PRODUCT \u2022 DESIGN", blink: true },
    { line1: "OCCASIONALLY", line2: "PRACTICAL", top: "SENTHIL NATHAN \u2022 CBE", bot: "PRODUCT \u2022 DESIGN", blink: false },
    { line1: "COLLECTOR OF", line2: "UNFINISHED BOOKS", top: "SENTHIL NATHAN \u2022 CBE", bot: "PRODUCT \u2022 DESIGN", blink: true }
  ];

  var FINAL_STAMP = {
    line1: "THAT'S ALL THE INK,",
    line2: "NOT ALL OF ME.",
    top: "SENTHIL NATHAN \u2022 CBE",
    bot: "PRODUCT \u2022 DESIGN",
    blink: true
  };

  var INK_CURVE = [1.0, 0.86, 0.72, 0.58, 0.46, 0.35, 0.22];
  var inkIndex = 0;
  var phraseIndex = 0;
  var armed = false;
  var muted = false;
  var uid = 0;
  var audioCtx = null;

  function playStampAudio(type) {
    if (muted) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var now = audioCtx.currentTime;

      if (type === "dip") {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(92, now + 0.08);
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.095);
        return;
      }

      var thump = audioCtx.createOscillator();
      var thumpGain = audioCtx.createGain();
      thump.type = "sine";
      thump.frequency.setValueAtTime(145, now);
      thump.frequency.exponentialRampToValueAtTime(42, now + 0.095);
      thumpGain.gain.setValueAtTime(0.38, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      thump.connect(thumpGain);
      thumpGain.connect(audioCtx.destination);
      thump.start(now);
      thump.stop(now + 0.115);

      var bufSize = Math.floor(audioCtx.sampleRate * 0.045);
      var buffer = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      var noise = audioCtx.createBufferSource();
      var filter = audioCtx.createBiquadFilter();
      var nGain = audioCtx.createGain();
      noise.buffer = buffer;
      filter.type = "bandpass";
      filter.frequency.value = 950;
      nGain.gain.value = 0.14;
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(audioCtx.destination);
      noise.start(now);
    } catch {}
  }

  function buildStampSvg(item, opacity, gritSeed, dryDisp) {
    var filterId = "stamp-grit-" + (++uid);
    var topId = "stamp-top-" + uid;
    var botId = "stamp-bot-" + uid;
    var eyeRect = item.blink
      ? '<rect x="49" y="37" width="8" height="2.6" rx="1.2" fill="#111113"/>'
      : '<rect x="49" y="34" width="8" height="8" rx="1.6" fill="#111113"/>';

    return (
      '<svg viewBox="0 0 136 136" style="opacity:' + opacity.toFixed(2) + '">' +
      "<defs>" +
      '<filter id="' + filterId + '" x="-15%" y="-15%" width="130%" height="130%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="' + gritSeed + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="' + dryDisp.toFixed(2) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      "</filter>" +
      '<path id="' + topId + '" d="M 18,68 A 50,50 0 1,1 118,68"/>' +
      '<path id="' + botId + '" d="M 118,70 A 50,50 0 1,1 18,70"/>' +
      "</defs>" +
      '<g filter="url(#' + filterId + ')">' +
      '<circle cx="68" cy="68" r="62" fill="rgba(255,255,255,0.72)" stroke="#0033ff" stroke-width="2.4" stroke-dasharray="6 3"/>' +
      '<circle cx="68" cy="68" r="53" fill="none" stroke="#0033ff" stroke-width="1.1"/>' +
      eyeRect +
      '<path d="M75 39 Q81 33 87 39" fill="none" stroke="#111113" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M52 50 Q68 58 84 50" fill="none" stroke="#0033ff" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="10" y="57" width="116" height="32" rx="4" fill="#0033ff"/>' +
      "</g>" +
      '<text fill="#0033ff" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="600" letter-spacing="1.2"><textPath href="#' + topId + '" startOffset="50%" text-anchor="middle">' + item.top + "</textPath></text>" +
      '<text fill="#0033ff" font-family="JetBrains Mono, monospace" font-size="7.2" font-weight="600" letter-spacing="1.1"><textPath href="#' + botId + '" startOffset="50%" text-anchor="middle">' + item.bot + "</textPath></text>" +
      '<text x="68" y="70.5" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="7.6" font-weight="800" letter-spacing="0.2" text-anchor="middle">' + item.line1 + "</text>" +
      '<text x="68" y="81.5" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="7.6" font-weight="800" letter-spacing="0.2" text-anchor="middle">' + item.line2 + "</text>" +
      "</svg>"
    );
  }

  function currentInkRatio() {
    return inkIndex < INK_CURVE.length ? INK_CURVE[inkIndex] : 0;
  }

  function getActiveStampItem() {
    if (inkIndex === INK_CURVE.length - 1) return FINAL_STAMP;
    return PERSONAL_STAMPS[phraseIndex % PERSONAL_STAMPS.length];
  }

  function syncStampUI() {
    var pct = Math.round(currentInkRatio() * 100);
    var item = getActiveStampItem();
    if (padLine1) padLine1.textContent = item.line1;
    if (padLine2) padLine2.textContent = item.line2;

    if (activeNote) activeNote.hidden = !armed;
    if (closeBtn) closeBtn.hidden = !armed;

    if (guideText && armed) {
      guideText.textContent = pct === 0
        ? "Out of ink! Click the blue stamp on my portrait to dip in fresh ink."
        : "Click anywhere across this canvas (even over my photo) to stamp. Every press fades naturally until you dip again.";
    }
    if (inkMeter) {
      inkMeter.textContent = pct > 0 ? "INK " + pct + "%" : "OUT OF INK";
      inkMeter.classList.toggle("is-empty", pct === 0);
    }
    if (cursorMeter) cursorMeter.textContent = pct > 0 ? "INK " + pct + "%" : "DIP ON PHOTO";
    if (cursorPreview) {
      cursorPreview.innerHTML = buildStampSvg(item, Math.max(0.22, currentInkRatio()), 17 + phraseIndex, 1.3);
    }
    inkPadBtn.classList.toggle("is-armed", armed);
    inkPadBtn.classList.toggle("is-pulsing", !armed);
    inkPadBtn.setAttribute("aria-pressed", String(armed));
  }

  function disarmStamp() {
    armed = false;
    document.documentElement.classList.remove("stamp-mode-cursor");
    document.documentElement.classList.remove("stamp-mode-in-story");
    if (stampCursor) stampCursor.classList.remove("is-visible");
    syncStampUI();
  }

  inkPadBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    playStampAudio("dip");
    if (!armed || currentInkRatio() === 0) {
      armed = true;
      inkIndex = 0;
      document.documentElement.classList.add("stamp-mode-cursor");
    } else {
      disarmStamp();
    }
    syncStampUI();
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      disarmStamp();
    });
  }

  storySection.addEventListener("pointermove", function (e) {
    if (!armed || e.pointerType !== "mouse" || !stampCursor) return;
    var overInteractive = !!(e.target && e.target.closest && e.target.closest("a, button"));
    var showStampCursor = !overInteractive;
    document.documentElement.classList.toggle("stamp-mode-in-story", showStampCursor);
    stampCursor.classList.toggle("is-visible", showStampCursor);
    stampCursor.style.transform = "translate3d(" + e.clientX.toFixed(1) + "px," + e.clientY.toFixed(1) + "px,0)";
  }, { passive: true });

  storySection.addEventListener("mouseleave", function () {
    document.documentElement.classList.remove("stamp-mode-in-story");
    if (stampCursor) stampCursor.classList.remove("is-visible");
  });

  storySection.addEventListener("click", function (e) {
    if (!armed) return;
    if (e.target && e.target.closest && e.target.closest("a, button")) return;

    var ink = currentInkRatio();
    if (ink <= 0) {
      syncStampUI();
      return;
    }

    var rect = stampLayer.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    var isFinal = inkIndex === INK_CURVE.length - 1;
    var item = getActiveStampItem();
    var rot = (-14 + Math.random() * 25).toFixed(1) + "deg";
    var dryDisp = 1.0 + inkIndex * 0.72;
    var seed = Math.floor(Math.random() * 900) + 1;

    var mark = document.createElement("div");
    mark.className = "stamped-mark";
    mark.style.left = x.toFixed(1) + "px";
    mark.style.top = y.toFixed(1) + "px";
    mark.style.setProperty("--rot", rot);
    mark.style.transform = "rotate(" + rot + ")";
    mark.innerHTML = buildStampSvg(item, ink, seed, dryDisp);
    stampLayer.appendChild(mark);

    if (stampLayer.children.length > 28) {
      stampLayer.removeChild(stampLayer.firstChild);
    }

    playStampAudio("stamp");
    if (!isFinal) phraseIndex = (phraseIndex + 1) % PERSONAL_STAMPS.length;
    inkIndex = Math.min(INK_CURVE.length, inkIndex + 1);
    syncStampUI();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      stampLayer.replaceChildren();
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      muted = !muted;
      muteBtn.textContent = muted ? "Sound: Off" : "Sound: On";
      muteBtn.setAttribute("aria-pressed", String(muted));
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && armed) disarmStamp();
  });

  syncStampUI();
})();
