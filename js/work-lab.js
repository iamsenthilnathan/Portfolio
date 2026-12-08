// Work Lab · Scroll Reveal, Filter & KPR-Style Index Scramble
(function () {
  var cards = document.querySelectorAll("#wl-grid .wl-card");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("is-in"); });
  }

  document.querySelectorAll(".wl-tab").forEach(function (t) {
    t.addEventListener("click", function () {
      var f = t.getAttribute("data-f");
      document.querySelectorAll(".wl-tab").forEach(function (x) { x.classList.toggle("is-active", x === t); });
      cards.forEach(function (c) {
        var hide = f !== "all" && c.getAttribute("data-cat") !== f;
        c.hidden = hide;
        if (!hide) c.classList.add("is-in");
      });
    });
  });

  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/";
  cards.forEach(function (card) {
    var idxEl = card.querySelector("[data-scramble]");
    if (!idxEl) return;
    var orig = idxEl.getAttribute("data-scramble");
    var timer = null;
    card.addEventListener("mouseenter", function () {
      var step = 0;
      clearInterval(timer);
      timer = setInterval(function () {
        idxEl.textContent = orig.split("").map(function (ch, i) {
          if (ch === " " || ch === "·" || i < step) return orig[i];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("");
        step += 1.5;
        if (step >= orig.length) {
          clearInterval(timer);
          idxEl.textContent = orig;
        }
      }, 24);
    });
  });
})();
