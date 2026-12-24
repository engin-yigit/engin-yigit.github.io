(function () {
  "use strict";

  const button = document.getElementById("backToTop");

  if (!button) {
    return;
  }

  function updateVisibility() {
    button.classList.toggle(
      "is-visible",
      window.scrollY > window.innerHeight * 0.75
    );
  }

  button.addEventListener("click", function () {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("resize", updateVisibility);
  updateVisibility();
})();
