// Bottom Dock Toolbar & Theme Switcher
(function () {
  var themeBtn = document.querySelector('[data-action="theme-toggle"]');
  var themePanel = document.querySelector(".tbar__theme-panel");
  var homeBtn = document.querySelector('[data-action="home"]');

  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("portfolio-theme", t); } catch {}
    document.querySelectorAll(".theme-opt").forEach(function (opt) {
      opt.classList.toggle("theme-opt--active", opt.dataset.theme === t);
    });
  }

  try {
    var saved = localStorage.getItem("portfolio-theme");
    if (saved) applyTheme(saved);
  } catch {}

  if (themeBtn && themePanel) {
    themeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      themePanel.hidden = !themePanel.hidden;
    });
    document.addEventListener("click", function (e) {
      if (!themePanel.contains(e.target) && e.target !== themeBtn) themePanel.hidden = true;
    });
    themePanel.querySelectorAll(".theme-opt").forEach(function (opt) {
      opt.addEventListener("click", function () {
        applyTheme(opt.dataset.theme);
        themePanel.hidden = true;
      });
    });
  }

  if (homeBtn) {
    homeBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
