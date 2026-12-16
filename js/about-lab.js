// Senthil Nathan · Tamil Hero Click-to-Who & Lime Hover Over Blue Hero
(function () {
  var hero = document.getElementById("ab-tamil-hero");
  var who = document.getElementById("who");
  if (hero && who) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const letters = hero.querySelectorAll('.ab-tamil-hero__svg [fill="#bdff00"]');
      letters.forEach((letter, i) => {
        letter.setAttribute("pathLength", "1");
        letter.animate([
          { stroke: "#bdff00", strokeDasharray: "1", strokeDashoffset: "1", fillOpacity: 0 },
          { stroke: "#bdff00", strokeDasharray: "1", strokeDashoffset: "0", fillOpacity: 0, offset: .48 },
          { stroke: "transparent", strokeDasharray: "1", strokeDashoffset: "0", fillOpacity: 1 }
        ], { duration: 1230, delay: 40 * i, fill: "backwards", easing: "ease-in-out" });
      });
    }
    hero.addEventListener("click", function () {
      who.scrollIntoView({ behavior: "smooth" });
    });

    function syncHeroNavHover() {
      var rect = hero.getBoundingClientRect();
      document.body.classList.toggle("is-about-hero-top", rect.bottom > 80);
    }
    syncHeroNavHover();
    window.addEventListener("scroll", function () { requestAnimationFrame(syncHeroNavHover); }, { passive: true });
  }
})();

// The four keepsakes work independently, including with Enter and Space.
document.querySelectorAll('.bio-item[aria-pressed]').forEach(item => {
  item.addEventListener('click', () => {
    item.setAttribute('aria-pressed', String(item.getAttribute('aria-pressed') !== 'true'));
  });
});
