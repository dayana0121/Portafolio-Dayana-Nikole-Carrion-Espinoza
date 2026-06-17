/**
 * Punto de entrada — Página de detalle de proyecto
 */
import { renderProjectDetail } from "./pages/project-detail.js";
import { initNavigation } from "./components/navigation.js";
import { initScrollEffects } from "./components/scroll.js";
import { initTheme } from "./components/theme.js";
import { initWhatsAppButton } from "./components/whatsapp.js";

document.addEventListener("DOMContentLoaded", () => {
  renderProjectDetail();
  initNavigation();
  initScrollEffects();
  initTheme();
  initWhatsAppButton();
});
