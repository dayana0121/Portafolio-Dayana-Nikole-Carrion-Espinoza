/**
 * Proyectos del portafolio.
 *
 * URL de detalle: proyecto/?id=slug
 *
 * VIDEO — campo videoEmbed (se muestra embebido en la página):
 *   • YouTube:  "https://www.youtube.com/watch?v=XXXXXXXX"
 *   • Local:    "assets/videos/projects/tu-proyecto/demo.mp4"  (.mp4, .webm, .mov)
 *
 * ENLACES — campo links (botones en la cabecera; se ocultan si están vacíos):
 *   • demo:           sitio web desplegado
 *   • video:          enlace externo al video (YouTube, Drive, etc.)
 *   • github:         repositorio
 *   • documentation:  documentación
 */

export const projects = [
  {
    id: "maquimpower-senati",
    slug: "maquimpower-senati",
    name: "Sistema Web de Gestión de Maquimpower",
    shortDescription:
      "Proyecto académico en SENATI para administrar la empresa Maquimpower mediante una aplicación web con operaciones CRUD y autenticación de usuarios.",
    image: "assets/images/projects/maquimpower-senati/cover.png",
    imageAlt: "Captura del dashboard del Sistema Web de Gestión de Maquimpower",
    technologies: [
      "ASP.NET",
      "MVC",
      "Entity Framework",
      "SQL Server",
      "Stored Procedures",
      "jQuery",
      "Ajax",
      "DataTables",
      "Visual Studio",
    ],
    status: "Completado (Proyecto Académico)",
    role: "Desarrolladora Full Stack — Frontend",
    objective:
      "Desarrollar una aplicación web que permitiera gestionar la información de la empresa Maquimpower de manera organizada, aplicando buenas prácticas de desarrollo de software y metodologías ágiles durante su construcción.",
    fullDescription:
      "Este proyecto fue desarrollado como una actividad académica dentro de la carrera de Desarrollo de Software en SENATI. Su propósito fue aplicar conocimientos de programación web, arquitectura de sistemas, bases de datos y control de versiones en un caso práctico de gestión empresarial orientado a la empresa Maquimpower.",
    problem:
      "Facilitar el registro, consulta, actualización y eliminación de información de la empresa Maquimpower mediante una interfaz web centralizada, evitando la gestión manual de datos.",
    architecture:
      "Arquitectura MVC (Modelo–Vista–Controlador) con acceso a datos mediante Entity Framework y SQL Server, incluyendo stored procedures para operaciones en base de datos.",
    features: [
      "Inicio de sesión y autenticación de usuarios",
      "Gestión de clientes, productos, usuarios, ventas y cotizaciones",
      "Administración de configuraciones, permisos y roles",
      "Operaciones CRUD: crear, editar y eliminar registros",
      "Búsqueda y visualización de datos con DataTables",
      "Interfaz web responsive",
    ],
    gallery: [
      "assets/images/projects/maquimpower-senati/screenshot-uno.png",
      "assets/images/projects/maquimpower-senati/screenshot-dos.png",
      "assets/images/projects/maquimpower-senati/screenshot-tres.png",
      "assets/images/projects/maquimpower-senati/screenshot-cuatro.png",
    ],
    videoEmbed: "assets/videos/projects/maquimpower-senati/video-demostrativo.mp4", // URL de YouTube/Vimeo embebido (ej: https://www.youtube.com/watch?v=XXXXX)
    participation:
      "Participé en el análisis, diseño, desarrollo e implementación del sistema, desarrollando la lógica de negocio, las interfaces de usuario y la integración con la base de datos.",
    challenges:
      "Implementar correctamente la autenticación, estructurar el proyecto siguiendo una arquitectura organizada y garantizar el correcto funcionamiento de las operaciones CRUD.",
    solutions:
      "Se diseñó una arquitectura modular, se implementó validación de datos y se organizaron los componentes para facilitar el mantenimiento del sistema.",
    learnings:
      "Fortalecí mis conocimientos en desarrollo web, integración con bases de datos, autenticación de usuarios, control de versiones con Git y aplicación de metodologías ágiles en proyectos académicos.",
    links: {
      github: "",
      demo: "",
      video: "",
      documentation: "",
    },
  },
  {
    id: "maquimpower-ecommerce",
    slug: "maquimpower-ecommerce",
    name: "Maquimpower E-commerce",
    shortDescription:
      "Plataforma de comercio electrónico especializada en equipos de limpieza profesional (hidrolavadoras, aspiradoras, carwash, detailing) con gestión de inventario, carrito y pasarela de pago integrada.",
    image: "assets/images/projects/maquimpower-ecommerce/cover.png",
    imageAlt: "Captura del homepage de Maquimpower E-commerce",
    technologies: [
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript",
      "jQuery",
      "Slick Carousel",
      "SweetAlert2",
      "Niubiz",
    ],
    status: "En proceso (Prácticas Profesionales)",
    role: "Desarrolladora Frontend",
    objective:
      "Digitalizar las ventas de Maquimpower (empresa peruana de equipos de limpieza industrial) con una plataforma e-commerce completa: catálogo de productos, carrito de compras, gestión de pedidos y panel de administración para inventario.",
    problem:
      "Las ventas se limitaban al contacto directo, sin presencia digital para llegar a clientes de todo Perú, y sin una forma centralizada de gestionar inventario, categorías y pedidos.",
    fullDescription:
      "Sitio web responsive para Maquimpower que integra catálogo de productos con filtrado por categorías, buscador en tiempo real (AJAX), carrito de compras con localStorage, detalle de productos con variaciones y fichas técnicas, integración con WhatsApp para consultas directas, panel de administración para productos, categorías y pedidos, pasarela Niubiz para pagos online, sliders de productos destacados y ofertas, y secciones de blog y academia.",
    architecture:
      "Frontend con HTML5, CSS3, Bootstrap 5 y JavaScript (vanilla + jQuery). Backend en PHP procedural con base de datos MySQL. Carousel con Slick Carousel, alertas con SweetAlert2 e integración de pagos mediante Niubiz API.",
    features: [
      "Catálogo de productos con categorías jerárquicas",
      "Buscador AJAX en tiempo real",
      "Carrito de compras persistente con localStorage",
      "Detalle de productos con galería, variaciones y fichas técnicas",
      "Sliders de productos destacados y ofertas",
      "Integración con WhatsApp Business",
      "Panel de administración (productos, categorías y pedidos)",
      "Integración con Niubiz para pagos seguros",
      "Blog y academia de formación",
    ],
    gallery: [
      "assets/images/projects/maquimpower-ecommerce/screenshot-uno.png",
      "assets/images/projects/maquimpower-ecommerce/screenshot-dos.png",
      "assets/images/projects/maquimpower-ecommerce/screenshot-tres.png",
      "assets/images/projects/maquimpower-ecommerce/screenshot-cuatro.png",
      "assets/images/projects/maquimpower-ecommerce/screenshot-cinco.png",
      "assets/images/projects/maquimpower-ecommerce/screenshot-seis.png",
    ],
    videoEmbed: "",
    // YouTube: "https://www.youtube.com/watch?v=XXXXXXXX"
    // Local:   "assets/videos/projects/maquimpower-ecommerce/demo.mp4"
    participation:
      "Desarrollé toda la parte frontend del proyecto: maquetación responsive de todas las páginas (homepage, catálogo, detalle de producto, checkout, blog, etc.), componentes UI con Bootstrap 5, buscador AJAX, carrito de compras, galería de productos, sliders con Slick, alertas con SweetAlert2, optimización UX/UI para mobile y desktop, y persistencia del carrito con localStorage.",
    challenges:
      "Lograr responsividad completa en móvil, tablet y desktop; optimizar la carga de múltiples imágenes de productos; mantener el carrito entre sesiones; y configurar Slick Carousel en distintas secciones con autoplay y pausa inteligente.",
    solutions:
      "Utilicé Bootstrap 5 con grid system y utilidades responsive; lazy loading e galería con previsualización; localStorage para sincronizar el carrito entre pestañas; e IntersectionObserver para pausar sliders fuera del viewport.",
    learnings:
      "Dominio de Bootstrap 5 responsive, manejo avanzado de JavaScript y jQuery, integración de librerías de terceros (Slick, SweetAlert2), optimización de rendimiento frontend, UX/UI para e-commerce y trabajo colaborativo con desarrollo backend.",
    links: {
      github: "",
      demo: "https://www.maquimpower.com/",
      video: "",
      documentation: "",
    },
  },
  {
    id: "erp-corporate",
    slug: "erp-corporate",
    name: "ERP Corporate",
    shortDescription:
      "Sistema de gestión empresarial completo desarrollado como proyecto académico en equipo. Incluye módulos de ventas, compras, inventario, nómina, contabilidad y más.",
    image: "assets/images/projects/erp-corporate/cover.png",
    imageAlt: "Captura del dashboard principal de ERP Corporate",
    technologies: [
      "ASP.NET Core MVC",
      ".NET 8",
      "MySQL",
      "Razor Views",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    status: "Completado (Proyecto Académico - Equipo)",
    role: "Desarrolladora Frontend",
    objective:
      "Desarrollar una plataforma integral de gestión empresarial que centralice y automatice los procesos clave de una organización, como trabajo académico en equipo para aplicar conocimientos de desarrollo web, bases de datos y arquitectura de software.",
    problem:
      "Las empresas pequeñas y medianas a menudo usan herramientas dispersas (hojas de cálculo, sistemas separados) para gestionar sus operaciones, lo que genera redundancia de datos, errores manuales y falta de información en tiempo real. El proyecto buscaba crear una solución integrada para abordar estos desafíos.",
    fullDescription:
      "ERP Corporate es un sistema de gestión empresarial desarrollado con ASP.NET Core MVC y MySQL que cuenta con más de 18 módulos funcionales. El sistema incluye autenticación de usuarios, dashboard principal con filtros por categoría, navegación lateral y vistas CRUD para cada módulo. Fue realizado como proyecto académico en equipo, con roles claramente definidos.",
    architecture:
      "Frontend con Razor Views (CSHTML), CSS modularizado, JavaScript vanilla e iconos SVG. Backend en ASP.NET Core MVC (.NET 8) con capa de servicios y controladores por módulo. Base de datos MySQL con stored procedures para operaciones CRUD. Patrón MVC (Model-View-Controller).",
    features: [
      "Principal: Dashboard, Panel Ejecutivo, Analítica, Reportes e Historial",
      "Operaciones: Ventas y CRM, Compras, Inventario y Logística",
      "Gestión empresarial: Organización, Personas y Terceros, RR.HH., Nómina y Activos Fijos",
      "Finanzas: Facturación, Caja y Bancos, Contabilidad, Descuentos y Aprobaciones",
      "Administración: Configuración, Seguridad (roles y permisos) y Sistema",
      "Autenticación de usuarios y vistas CRUD por módulo",
      "Dashboard con filtros por categoría y diseño responsive",
    ],
    gallery: [
      "assets/images/projects/erp-corporate/screenshot-uno.png",
      "assets/images/projects/erp-corporate/screenshot-dos.png",
      "assets/images/projects/erp-corporate/screenshot-tres.png",
      "assets/images/projects/erp-corporate/screenshot-cuatro.png",
      "assets/images/projects/erp-corporate/screenshot-cinco.png",
      "assets/images/projects/erp-corporate/screenshot-seis.png",
      "assets/images/projects/erp-corporate/screenshot-siete.png",
      "assets/images/projects/erp-corporate/screenshot-ocho.png",
      "assets/images/projects/erp-corporate/screenshot-nueve.png",
      "assets/images/projects/erp-corporate/screenshot-diez.png",
      "assets/images/projects/erp-corporate/screenshot-once.png",
      "assets/images/projects/erp-corporate/screenshot-doce.png",
      "assets/images/projects/erp-corporate/screenshot-trece.png",
      "assets/images/projects/erp-corporate/screenshot-catorce.png",
      "assets/images/projects/erp-corporate/screenshot-quince.png",
      "assets/images/projects/erp-corporate/screenshot-diesciseis.png",
      "assets/images/projects/erp-corporate/screenshot-diescisiete.png",
      "assets/images/projects/erp-corporate/screenshot-diesciocho.png",
      "assets/images/projects/erp-corporate/screenshot-diescinueve.png",
      "assets/images/projects/erp-corporate/screenshot-veinte.png",
      "assets/images/projects/erp-corporate/screenshot-veinti y uno.png",
      "assets/images/projects/erp-corporate/screenshot-veinte y dos.png",
      "assets/images/projects/erp-corporate/screenshot-veinte y tres.png",
      "assets/images/projects/erp-corporate/screenshot-veinte y cuatro.png",
    ],
    videoEmbed: "",
    // YouTube: "https://www.youtube.com/watch?v=XXXXXXXX"
    // Local:   "assets/videos/projects/erp-corporate/demo.mp4"
    participation: [
      "Diseño y maquetación de todas las vistas (Login, Register, Dashboard y módulos)",
      "Estilos CSS modularizados por cada módulo y vista",
      "Interacciones y funcionalidades con JavaScript vanilla",
      "Sistema de navegación lateral con scroll persistente",
      "Filtros del dashboard por categorías",
      "Diseño responsive para móvil y escritorio",
      "Iconos SVG personalizados para cada módulo",
      "Estructura de carpetas organizada para CSS y JS",
    ],
    team: [
      { role: "Frontend", member: "Dayana Nikole Carrión Espinoza" },
      //{ role: "Backend", member: "[Nombre del compañero/a]" },
      //{ role: "Base de datos", member: "[Nombre del compañero/a]" },
    ],
    challenges: [
      "Coordinar el trabajo en equipo para integrar frontend y backend sin conflictos",
      "Crear una interfaz consistente para más de 50 vistas diferentes",
      "Implementar diseño responsive adaptativo a múltiples tamaños de pantalla",
      "Organizar el código CSS y JS de manera modular y mantenible",
      "Asegurar la integración correcta con los endpoints del backend",
    ],
    solutions: [
      "Estructura de carpetas por módulo para CSS y JS",
      "Variables CSS para colores acentuados por módulo",
      "Grid responsive: dashboard de 4 a 1 columna según tamaño de pantalla",
      "Scroll del sidebar guardado en sessionStorage",
      "Vistas parciales reutilizables para CRUD compartido entre módulos",
      "Reuniones periódicas con el equipo para alinear el progreso",
    ],
    learnings: [
      "Manejo avanzado de CSS Grid y Flexbox para layouts complejos",
      "Organización de código frontend en proyectos grandes",
      "Implementación de diseño responsive profesional",
      "Integración de Razor Views con CSS/JS modularizado",
      "Uso de SVG para iconografía escalable y ligera",
      "Trabajo colaborativo en equipo y resolución de conflictos",
      "Metodologías ágiles aplicadas a proyectos académicos",
    ],
    links: {
      github: "",
      demo: "",
      video: "",
      documentation: "",
    },
  },
  {
    id: "mfa-reconocimiento-facial",
    slug: "mfa-reconocimiento-facial",
    name: "Sistema de Autenticación Multifactor (MFA) con Reconocimiento Facial",
    shortDescription:
      "Plataforma de seguridad con inicio de sesión tradicional, reconocimiento facial, verificación por OTP y dashboard analítico en tiempo real.",
    image: "assets/images/projects/mfa-reconocimiento-facial/cover.jpg",
    imageAlt: "Dashboard analítico del Sistema MFA con Reconocimiento Facial",
    technologies: [
      "PHP",
      "MVC",
      "MySQL",
      "JavaScript",
      "Face-API.js",
      "Bootstrap 5",
      "Chart.js",
      "PHPMailer",
      "SweetAlert2",
    ],
    status: "Completado (Proyecto Académico)",
    role: "Desarrolladora Frontend",
    objective:
      "Implementar un sistema de autenticación seguro con múltiples factores (contraseña + OTP + reconocimiento facial) y un dashboard de monitoreo para administración de usuarios.",
    problem:
      "La falta de seguridad en sistemas de login tradicionales. Se buscó agregar capas adicionales de verificación para proteger el acceso a la plataforma.",
    fullDescription:
      "Sistema basado en el patrón MVC que permite el registro de usuarios, inicio de sesión tradicional y facial, verificación de correo electrónico mediante OTP (One-Time Password) con expiración de 5 minutos, y un dashboard analítico con gráficos en tiempo real para monitorear el estado de los usuarios.",
    architecture: "PHP MVC + API REST + MySQL",
    features: [
      "Registro de usuarios con validación de contraseña segura",
      "Inicio de sesión tradicional",
      "Inicio de sesión con reconocimiento facial (Face-API.js)",
      "Verificación por OTP enviado por correo electrónico",
      "Dashboard analítico con gráficos y tabla en tiempo real",
      "Autolimpieza de cuentas no verificadas expiradas",
    ],
    gallery: [
      "assets/images/projects/mfa-reconocimiento-facial/Imagen27.jpg",
      "assets/images/projects/mfa-reconocimiento-facial/Imagen2.jpg",
      "assets/images/projects/mfa-reconocimiento-facial/Imagen28.jpg",
      "assets/images/projects/mfa-reconocimiento-facial/Imagen29.jpg",
      "assets/images/projects/mfa-reconocimiento-facial/Imagen1.jpg",
    ],
    videoEmbed: "",
    // YouTube: "https://www.youtube.com/watch?v=XXXXXXXX"
    // Local:   "assets/videos/projects/mfa-reconocimiento-facial/demo.mp4"
    participation: [
      "Interfaces de login, registro y verificación OTP",
      "Dashboard analítico con Bootstrap 5 y Chart.js",
      "Integración con Face-API.js para reconocimiento facial",
      "Estilos y diseño visual completo del sistema",
    ],
    challenges: [
      "Integración del reconocimiento facial con el backend",
      "Sincronización del dashboard en tiempo real",
      "Implementación segura del OTP con expiración",
    ],
    solutions: [
      "Uso de Face-API.js para el reconocimiento facial",
      "API REST para actualizar el dashboard cada segundo",
      "Autolimpieza de cuentas expiradas desde el backend",
    ],
    learnings: [
      "Manejo de patrón MVC en PHP",
      "Integración de APIs de reconocimiento facial",
      "Creación de dashboards con Chart.js",
      "Implementación de autenticación multifactor",
    ],
    links: {
      github: "",
      demo: "",
      video: "",
      documentation: "",
    },
  },
  {
    id: "erp-gestion-comercial",
    slug: "erp-gestion-comercial",
    name: "ERP de Gestión Comercial y Operativa",
    shortDescription:
      "Sistema web desarrollado durante mis prácticas para centralizar procesos de ventas, cotizaciones, caja, inventario y gestión operativa en una sola plataforma.",
    image: "assets/images/projects/erp-gestion-comercial/cover.png",
    imageAlt: "Captura del dashboard del ERP de Gestión Comercial y Operativa",
    technologies: [
      "React",
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "API REST",
    ],
    status: "En desarrollo (Prácticas Profesionales)",
    role: "Desarrolladora Full Stack",
    objective:
      "Digitalizar y organizar los procesos internos de gestión comercial y operativa, reduciendo el trabajo manual y mejorando el control de la información.",
    problem:
      "Antes del sistema, varias tareas se manejaban de forma dispersa o manual, lo que podía generar demoras, errores de registro y poca visibilidad sobre ventas, caja, inventario y documentos comerciales.",
    fullDescription:
      "Desarrollé un sistema ERP web como parte de mis prácticas profesionales. El proyecto fue realizado bajo un acuerdo de confidencialidad, por lo que la información pública se presenta de forma general y sin mencionar el nombre de la empresa. El sistema permite gestionar procesos como ventas, cotizaciones, caja, inventario y otros módulos operativos desde una interfaz centralizada, mejorando la organización y el seguimiento de la información.",
    architecture:
      "Frontend en React, backend en PHP, base de datos en MySQL y comunicación entre capas mediante API REST.",
    features: [
      "Gestión de ventas",
      "Cotizaciones",
      "Caja e ingresos/egresos",
      "Inventario",
      "Registro y consulta de datos",
      "Reportes operativos",
      "Control de usuarios y accesos",
      "Seguimiento de procesos internos",
    ],
    gallery: [
      "assets/images/projects/erp-gestion-comercial/screenshot-uno.png",
    ],
    videoEmbed: "",
    // YouTube: "https://www.youtube.com/watch?v=XXXXXXXX"
    // Local:   "assets/videos/projects/erp-gestion-comercial/demo.mp4"
    participation:
      "Participé en el diseño e implementación de interfaces, desarrollo de módulos funcionales, integración con la base de datos, consumo de servicios API y mejoras de experiencia de usuario.",
    challenges:
      "Organizar correctamente los módulos para que la información se mantuviera consistente entre ventas, caja e inventario, además de adaptar la interfaz a las necesidades operativas reales del sistema.",
    solutions:
      "Se estructuró la lógica por módulos, se validaron flujos de registro y actualización de datos, y se mejoró la interacción del usuario para hacer el sistema más claro y ordenado.",
    learnings:
      "Fortalecí mis conocimientos en desarrollo web, integración frontend-backend, manejo de bases de datos, organización de módulos de negocio y trabajo en un entorno real de prácticas.",
    links: {
      github: "",
      demo: "",
      video: "",
      documentation: "",
    },
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((p) => p.slug);
}
