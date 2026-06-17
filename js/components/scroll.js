/**
 * Animaciones de scroll, botón volver arriba y barras de habilidades.
 */
export function initScrollEffects() {
  /* Revelar elementos al entrar en viewport */
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* Botón volver arriba */
  const backToTop = document.querySelector(".back-to-top");

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 500) {
        backToTop?.classList.add("is-visible");
      } else {
        backToTop?.classList.remove("is-visible");
      }
    },
    { passive: true }
  );

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* Animar barras de habilidades */
  const skillBars = document.querySelectorAll(".skill-bar__fill");

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-animated");
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));
}
