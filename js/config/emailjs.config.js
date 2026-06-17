/**
 * ═══════════════════════════════════════════════════════════════════
 *  CONFIGURACIÓN DE EMAILJS — Coloca aquí tus credenciales
 * ═══════════════════════════════════════════════════════════════════
 *
 *  PASO 1 — Crea una cuenta gratuita en https://www.emailjs.com/
 *
 *  PASO 2 — Email Service (conecta tu Gmail u otro correo)
 *           Dashboard → Email Services → Add New Service
 *           Copia el Service ID y pégalo abajo en servicbeId
 *
 *  PASO 3 — Email Template
 *           Dashboard → Email Templates → Create New Template
 *           Configura el template con estas variables:
 *             {{from_name}}   → nombre del visitante
 *             {{from_email}}  → correo del visitante
 *             {{message}}     → mensaje del formulario
 *           En "To Email" pon: dayanacarrionespinoza@gmail.com
 *           Copia el Template ID y pégalo abajo en templateId
 *
 *  PASO 4 — Public Key
 *           Dashboard → Account → API Keys → Public Key
 *           Copia la Public Key y pégala abajo en publicKey
 *
 * ═══════════════════════════════════════════════════════════════════
 */
export const emailjsConfig = {
  /** Email Services → tu servicio → Service ID */
  serviceId: "service_srftjzi",

  /** Email Templates → tu plantilla → Template ID */
  templateId: "template_etqsbmi",

  /** Account → API Keys → Public Key */
  publicKey: "FQdXfDKG8g0JPP6TW",
};

/** Nombres de variables del template (cámbialos si tu plantilla usa otros nombres) */
export const emailjsTemplateFields = {
  name: "from_name",
  email: "from_email",
  message: "message",
};

/**
 * Comprueba si EmailJS está configurado con credenciales reales.
 */
export function isEmailJsConfigured() {
  const { serviceId, templateId, publicKey } = emailjsConfig;
  const placeholders = ["TU_SERVICE_ID", "TU_TEMPLATE_ID", "TU_PUBLIC_KEY", ""];

  return (
    !placeholders.includes(serviceId) &&
    !placeholders.includes(templateId) &&
    !placeholders.includes(publicKey)
  );
}
