/**
 * Envío del formulario de contacto vía EmailJS.
 */
import { profile } from "../data/profile.js";
import {
  emailjsConfig,
  emailjsTemplateFields,
  isEmailJsConfigured,
} from "../config/emailjs.config.js";

const EMAILJS_CDN =
  "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";

let emailjsLoaded = false;

export function initContactForm() {
  document.addEventListener("submit", (e) => {
    if (e.target.id !== "contact-form") return;
    e.preventDefault();
    handleSubmit(e.target);
  });
}

async function loadEmailJs() {
  if (emailjsLoaded && window.emailjs) return window.emailjs;

  await new Promise((resolve, reject) => {
    if (window.emailjs) {
      emailjsLoaded = true;
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = EMAILJS_CDN;
    script.async = true;
    script.onload = () => {
      emailjsLoaded = true;
      resolve();
    };
    script.onerror = () => reject(new Error("No se pudo cargar EmailJS"));
    document.head.appendChild(script);
  });

  return window.emailjs;
}

async function handleSubmit(form) {
  clearFormFeedback(form);

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let valid = true;

  if (!name) {
    showFieldError(form, "name", "El nombre es obligatorio.");
    valid = false;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFieldError(form, "email", "Introduce un correo electrónico válido.");
    valid = false;
  }

  if (!message || message.length < 10) {
    showFieldError(form, "message", "El mensaje debe tener al menos 10 caracteres.");
    valid = false;
  }

  if (!valid) return;

  if (!isEmailJsConfigured()) {
    showGlobalError(
      form,
      "EmailJS no está configurado. Agrega tu Service ID, Template ID y Public Key en js/config/emailjs.config.js"
    );
    return;
  }

  const submitBtn = form.querySelector('[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  try {
    const emailjs = await loadEmailJs();
    emailjs.init(emailjsConfig.publicKey);

    const templateParams = {
      [emailjsTemplateFields.name]: name,
      [emailjsTemplateFields.email]: email,
      [emailjsTemplateFields.message]: message,
    };

    await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      templateParams
    );

    showSuccess(form, profile.contact.successMessage);
    form.reset();
  } catch (error) {
    console.error("EmailJS error:", error);
    showGlobalError(
      form,
      profile.contact.errorMessage ||
        "No se pudo enviar el mensaje. Verifica tu configuración de EmailJS e intenta de nuevo."
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Enviar mensaje";
  }
}

function showFieldError(form, field, message) {
  const errorEl = form.querySelector(`[data-error="${field}"]`);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }
}

function showGlobalError(form, message) {
  const errorEl = form.querySelector("#form-error");
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }
}

function showSuccess(form, message) {
  const successEl = form.querySelector("#form-success");
  if (successEl) {
    successEl.textContent = message;
    successEl.hidden = false;
  }
}

function clearFormFeedback(form) {
  form.querySelectorAll(".form-error").forEach((el) => {
    el.hidden = true;
    el.textContent = "";
  });

  const successEl = form.querySelector("#form-success");
  const globalErrorEl = form.querySelector("#form-error");

  if (successEl) successEl.hidden = true;
  if (globalErrorEl) globalErrorEl.hidden = true;
}
