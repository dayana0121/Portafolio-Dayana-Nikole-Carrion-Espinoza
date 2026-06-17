/**
 * Línea de tiempo profesional.
 * type: "education" | "certification" | "course" | "experience" | "project" | "volunteer"
 */
export const timeline = [
  {
    id: "timeline-maquimpower",
    type: "experience",
    date: "Marzo 2026 — Junio 2026",
    title: "Desarrolladora de Software Web",
    organization: "Maquimpower",
    description:
      "Desarrollo de un ERP web con módulos de ventas, compras, inventario, caja, clientes, proveedores y reportes. Interfaces responsivas en React, APIs REST, control de stock y funcionalidades orientadas a facturación electrónica.",
  },
  {
    id: "timeline-apm",
    type: "experience",
    date: "Julio 2025 — Diciembre 2025",
    title: "Programadora",
    organization: "APM Inversiones",
    description:
      "Sistema web de gestión para un centro de reflexoterapia: CRUD de pacientes, citas, productos y vouchers. Análisis y diseño con historias de usuario, desarrollo con PHP y Python, y dockerización para entorno de desarrollo.",
  },
  {
    id: "timeline-senati",
    type: "education",
    date: "Febrero 2024 — Actualidad",
    title: "Desarrollo de Software (5.° semestre)",
    organization: "SENATI",
    description:
      "Formación técnica en desarrollo de software con enfoque en aplicaciones web, bases de datos, programación orientada a objetos y buenas prácticas de ingeniería.",
  },
  {
    id: "timeline-forge",
    type: "course",
    date: "Marzo 2023 — Febrero 2024",
    title: "Programa Tu Futuro",
    organization: "Fundación Forge Perú",
    description:
      "Desarrollo de habilidades socioemocionales, digitales y de empleabilidad, con experiencia de voluntariado y liderazgo.",
  },
  {
    id: "timeline-chicas-tec",
    type: "course",
    date: "Noviembre 2022 — Abril 2023",
    title: "Programación y Diseño Web",
    organization: "+Chicas Tec, Crack The Code, Educa, Impacta, Crece",
    description:
      "Fundamentos de construcción de páginas web con HTML, CSS y JavaScript.",
  },
  {
    id: "timeline-cconna",
    type: "volunteer",
    date: "Enero 2022 — Diciembre 2023",
    title: "Voluntariado",
    organization: "CCONNA — Consejo Consultivo de Niñas, Niños y Adolescentes (Carabayllo)",
    description:
      "Participación en actividades para promover los derechos de la niñez y adolescencia a nivel distrital.",
  },
];

export const timelineTypeLabels = {
  education: "Estudios",
  certification: "Certificación",
  course: "Curso",
  experience: "Experiencia",
  project: "Proyecto",
  volunteer: "Voluntariado",
};
