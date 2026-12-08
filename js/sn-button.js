// Senthil Nathan: Signature Marker-Wipe Buttons
(function () {
  var SVG_NS = "http://www.w3.org/2000/svg";
  var OVERHANG = [[7, 11], [12, 5]];
  var uid = 0;

  function clamp(min, max, v) { return Math.min(max, Math.max(min, v)); }
  function power4Out(t) { return 1 - Math.pow(1 - clamp(0, 1, t), 4); }
  function featherFromDelta(d) { return Math.min(0.3, Math.abs(d) * 2.2); }

  function setStops(stops, s, e, ls, le) {
    var span = Math.max(0, e - s);
    var scale = ls + le > 0.9 * span && ls + le > 0 ? (0.9 * span) / (ls + le) : 1;
    var s0 = clamp(0, 1, s);
    var s1 = clamp(0, 1, s + ls * scale);
    var e1 = Math.max(s1, clamp(0, 1, e - le * scale));
    var e0 = clamp(0, 1, e);
    var d = span > 0.004 ? 1 : 0;
    var vals = [[0, 0], [s0, 0], [s1, d], [e1, d], [e0, 0], [1, 0]];
    for (var i = 0; i < 6; i++) {
      stops[i].setAttribute("offset", String(vals[i][0]));
      stops[i].setAttribute("stop-opacity", String(vals[i][1]));
    }
  }

  function makeGrad(defs, p0, p1) {
    var id = "sn-btn-grad-" + (++uid);
    var g = document.createElementNS(SVG_NS, "linearGradient");
    g.id = id;
    g.setAttribute("gradientUnits", "userSpaceOnUse");
    g.setAttribute("x1", String(p0[0]));
    g.setAttribute("y1", String(p0[1]));
    g.setAttribute("x2", String(p1[0]));
    g.setAttribute("y2", String(p1[1]));
    var stops = [];
    for (var i = 0; i < 6; i++) {
      var st = document.createElementNS(SVG_NS, "stop");
      st.setAttribute("stop-color", "currentColor");
      g.appendChild(st);
      stops.push(st);
    }
    defs.appendChild(g);
    return { id: id, stops: stops };
  }

  function initBtn(btn) {
    if (btn.dataset.snInit) return;
    btn.dataset.snInit = "1";
    var state = {
      svg: null, on: null, key: "", stops: [], ends: [], w: 0,
      st: { s1: 0, e1: 0, s2: 0, e2: 0 },
      was: { s1: 0, e1: 0, s2: 0, e2: 0 },
      raf: null
    };

    function ensureDOM() {
      if (!state.svg) {
        var svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("class", "marker_strokes");
        svg.setAttribute("aria-hidden", "true");
        var on = document.createElement("span");
        on.className = "marker_label";
        on.setAttribute("aria-hidden", "true");
        Array.from(btn.childNodes).forEach(function (n) {
          on.appendChild(n.cloneNode(true));
        });
        btn.prepend(svg);
        btn.appendChild(on);
        state.svg = svg;
        state.on = on;
      }

      var W = btn.offsetWidth;
      var H = btn.offsetHeight;
      var key = W + "x" + H;
      if (state.key === key) return;
      state.key = key;
      state.w = W;

      var svgEl = state.svg;
      svgEl.setAttribute("viewBox", "-18 -18 " + (W + 36) + " " + (H + 36));
      svgEl.replaceChildren();
      var defs = document.createElementNS(SVG_NS, "defs");
      svgEl.appendChild(defs);
      state.stops = [];
      state.ends = [];

      var g = H / 2;
      var sw = 1.42 * g;
      var b = Math.min(0.05 * H, 3);
      var scale = clamp(0.45, 1, H / 48);

      for (var i = 0; i < 2; i++) {
        var cy = g * (i + 0.5);
        var l = OVERHANG[i][0] * scale;
        var c = OVERHANG[i][1] * scale;
        state.ends.push([l, c]);
        var pts = i % 2 ? [[W + c, cy - b], [-l, cy + b]] : [[-l, cy + b], [W + c, cy - b]];
        var path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", "M" + pts[0][0] + " " + pts[0][1] + " L" + pts[1][0] + " " + pts[1][1]);
        path.style.strokeWidth = sw + "px";
        var grad = makeGrad(defs, pts[0], pts[1]);
        path.setAttribute("stroke", "url(#" + grad.id + ")");
        state.stops.push(grad.stops);
        svgEl.appendChild(path);
      }
      render(true);
    }

    function render(settled) {
      var st = state.st, was = state.was, W = state.w;
      var fs1 = settled ? 0 : featherFromDelta(st.s1 - was.s1);
      var fe1 = settled ? 0 : featherFromDelta(st.e1 - was.e1);
      var fs2 = settled ? 0 : featherFromDelta(st.s2 - was.s2);
      var fe2 = settled ? 0 : featherFromDelta(st.e2 - was.e2);
      Object.assign(was, st);

      if (state.stops.length === 2) {
        setStops(state.stops[0], st.s1, st.e1, fs1, fe1);
        setStops(state.stops[1], st.s2, st.e2, fs2, fe2);
      }

      var pct = function (px) { return (clamp(0, W, px) / W) * 100; };
      var l1 = state.ends[0][0], c1 = state.ends[0][1];
      var l2 = state.ends[1][0], c2 = state.ends[1][1];
      var x = function (t) { return pct(t * (W + l1 + c1) - l1); };
      var E = function (t) { return pct(W + c2 - t * (W + c2 + l2)); };

      var A = x(st.s1 + fs1 / 2).toFixed(2);
      var k = x(st.e1 - fe1 / 2).toFixed(2);
      var D = E(st.e2 - fe2 / 2).toFixed(2);
      var q = E(st.s2 + fs2 / 2).toFixed(2);

      state.on.style.clipPath =
        "polygon(" + A + "% -40%, " + k + "% -40%, " + k + "% 55%, " + q + "% 55%, " + q + "% 140%, " + D + "% 140%, " + D + "% 55%, " + A + "% 55%)";
    }

    function animateHover(entering) {
      ensureDOM();
      cancelAnimationFrame(state.raf);
      var dur = entering ? 160 : 136;
      var delay2 = entering ? 0.3 * dur : 0.4 * dur;
      var start = performance.now();

      if (entering) {
        btn.classList.add("is-mk");
        state.st = { s1: 0, e1: 0, s2: 0, e2: 0 };
        state.was = { s1: 0, e1: 0, s2: 0, e2: 0 };
      } else {
        btn.classList.remove("is-mk");
      }

      function step(now) {
        var elapsed = now - start;
        var t1 = power4Out(elapsed / dur);
        var t2 = power4Out((elapsed - delay2) / dur);

        if (entering) {
          state.st.e1 = t1;
          state.st.e2 = t2;
        } else {
          state.st.s1 = t1;
          state.st.s2 = t2;
        }

        var done = elapsed >= dur + delay2;
        render(done);
        if (!done) state.raf = requestAnimationFrame(step);
      }
      state.raf = requestAnimationFrame(step);
    }

    btn.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "touch") return;
      animateHover(true);
    });

    btn.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "touch") return;
      btn.style.transform = "";
      animateHover(false);
    });

    btn.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = btn.getBoundingClientRect();
      var dx = (e.clientX - r.left - r.width / 2) * 0.14;
      var dy = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = "translate3d(" + dx.toFixed(2) + "px," + dy.toFixed(2) + "px,0)";
    });
  }

  window.initSnButtons = function () {
    document.querySelectorAll(".sn-btn").forEach(initBtn);
  };
  window.initSnButtons();
})();
