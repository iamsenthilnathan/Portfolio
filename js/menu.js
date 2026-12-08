// Senthil Nathan: Floating Cobalt Navigation Drawer
(function () {
  var trigger = document.getElementById("sn-nav-trigger");
  var drawer = document.getElementById("sn-nav-drawer");
  var backdrop = document.getElementById("sn-nav-backdrop");
  var closeBtn = document.getElementById("sn-nav-close");
  if (!trigger || !drawer || !backdrop) return;

  function open() {
    drawer.classList.add("is-open");
    drawer.removeAttribute("aria-hidden");
    drawer.removeAttribute("inert");
    backdrop.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
  }

  function close() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.setAttribute("inert", "");
    backdrop.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
  }

  trigger.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      e.preventDefault();
      close();
    }
  });

  drawer.querySelectorAll(".sn-nav__link").forEach(function (link) {
    link.addEventListener("click", function () {
      drawer.querySelectorAll(".sn-nav__link").forEach(function (l) { l.classList.remove("is-active"); });
      link.classList.add("is-active");
      close();
    });
  });
})();
