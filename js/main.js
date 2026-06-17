/**
 * Punto de entrada — Página principal
 */
import { renderHomePage } from "./components/render-home.js";
import { initNavigation } from "./components/navigation.js";
import { initScrollEffects } from "./components/scroll.js";
import { initTheme } from "./components/theme.js";
import { initContactForm } from "./components/contact-form.js";
import { initWhatsAppButton } from "./components/whatsapp.js";

document.addEventListener("DOMContentLoaded", () => {
  renderHomePage();
  initNavigation();
  initScrollEffects();
  initTheme();
  initContactForm();
  initWhatsAppButton();
});
