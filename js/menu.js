// Senthil Nathan: Floating Cobalt Navigation Drawer
(function () {
  var trigger = document.getElementById("sn-nav-trigger");
  var drawer = document.getElementById("sn-nav-drawer");
  var backdrop = document.getElementById("sn-nav-backdrop");
  var closeBtn = document.getElementById("sn-nav-close");
  if (!trigger || !drawer || !backdrop) return;

  // Resolve Contact on this document even when case.html uses <base href="/">.
  var contact = document.getElementById("contact");
  var contactLink = drawer.querySelector('a[href="#contact"]');
  if (contact && contactLink) {
    contactLink.href = location.pathname + location.search + "#contact";
    contactLink.addEventListener("click", function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (location.hash !== "#contact") history.pushState(null, "", location.pathname + location.search + "#contact");
      // A sticky footer's visible rectangle can be behind the preceding section.
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
      contact.setAttribute("tabindex", "-1");
      contact.focus({ preventScroll: true });
    });
  }

  function open() {
    drawer.scrollTop = 0;
    drawer.classList.add("is-open");
    drawer.removeAttribute("aria-hidden");
    drawer.removeAttribute("inert");
    backdrop.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function close() {
    if (drawer.contains(document.activeElement)) trigger.focus({ preventScroll: true });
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
