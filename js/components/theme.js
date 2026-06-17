/**
 * Toggle de tema claro/oscuro.
 * Modo oscuro por defecto según requisitos.
 */
import { icons } from "../utils/helpers.js";

const THEME_KEY = "portfolio-theme";

export function initTheme() {
  const toggle = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem(THEME_KEY);

  /* Por defecto: oscuro (sin data-theme o data-theme="dark") */
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  updateToggleIcon(toggle);

  toggle?.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem(THEME_KEY, "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem(THEME_KEY, "light");
    }

    updateToggleIcon(toggle);
  });
}

function updateToggleIcon(toggle) {
  if (!toggle) return;
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const label = isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro";
  toggle.innerHTML = `<span class="sr-only">${label}</span>${isLight ? icons.moon : icons.sun}`;
}
