/**
 * Renderizado de la página de detalle de proyecto.
 */
import { getProjectBySlug } from "../data/projects.js";
import { profile } from "../data/profile.js";
import { escapeHtml, getUrlParam, isValidLink, icons } from "../utils/helpers.js";

export function renderProjectDetail() {
  const slug = getUrlParam("id");
  const container = document.getElementById("project-detail");
  if (!container) return;

  if (!slug) {
    renderNotFound(container, "No se especificó un proyecto.");
    return;
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    renderNotFound(container, `No se encontró el proyecto "${escapeHtml(slug)}".`);
    return;
  }

  document.title = `${project.name} | ${profile.name}`;

  const links = renderProjectLinks(project.links || {});

  container.innerHTML = `
    <div class="container">
      <a href="../index.html#proyectos" class="project-detail__back">
        ${icons.arrowLeft} Volver a proyectos
      </a>

      <header class="project-detail__hero">
        <h1 class="project-detail__title">${escapeHtml(project.name)}</h1>
        <div class="project-detail__meta">
          ${project.status ? `<span class="tag tag--status">${escapeHtml(project.status)}</span>` : ""}
          ${(project.technologies || []).map((t) => `<span class="tag tag--outline">${escapeHtml(t)}</span>`).join("")}
        </div>
      </header>

      ${
        project.image
          ? `<div class="project-detail__cover">
              <img src="../${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.name)}" loading="eager">
            </div>`
          : ""
      }

      ${links ? `<div class="project-detail__links">${links}</div>` : ""}

      <div class="project-detail__content">
        <main>
          ${renderSection("Objetivo", project.objective)}
          ${renderSection("Descripción", project.fullDescription)}
          ${renderSection("Problema", project.problem)}
          ${renderSection("Arquitectura", project.architecture)}
          ${renderFeatures(project.features)}
          ${renderGallery(project.gallery)}
          ${renderVideo(project.videoEmbed)}
          ${renderSection("Mi participación", project.participation)}
          ${renderTeam(project.team)}
          ${renderSection("Retos enfrentados", project.challenges)}
          ${renderSection("Soluciones implementadas", project.solutions)}
          ${renderSection("Aprendizajes obtenidos", project.learnings)}
        </main>

        <aside class="project-detail__sidebar">
          <div class="project-detail__info-card">
            ${project.role ? infoItem("Rol", project.role) : ""}
            ${project.status ? infoItem("Estado", project.status) : ""}
            ${
              project.technologies?.length
                ? `<div class="project-detail__info-item">
                    <p class="project-detail__info-label">Tecnologías</p>
                    <div class="project-detail__info-value">
                      ${project.technologies.map((t) => `<span class="tag tag--outline" style="margin:2px">${escapeHtml(t)}</span>`).join("")}
                    </div>
                  </div>`
                : ""
            }
          </div>
        </aside>
      </div>
    </div>
  `;

  initGalleryLightbox();
}

function renderSection(title, content) {
  if (!content) return "";

  if (Array.isArray(content)) {
    return `
      <section class="project-detail__section reveal">
        <h2>${escapeHtml(title)}</h2>
        <ul>
          ${content.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </section>
    `;
  }

  return `
    <section class="project-detail__section reveal">
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(content)}</p>
    </section>
  `;
}

function renderTeam(team) {
  if (!team?.length) return "";
  return `
    <section class="project-detail__section reveal">
      <h2>Equipo de trabajo</h2>
      <ul>
        ${team
          .map(
            (member) =>
              `<li><strong>${escapeHtml(member.role)}:</strong> ${escapeHtml(member.member)}</li>`
          )
          .join("")}
      </ul>
    </section>
  `;
}

function renderFeatures(features) {
  if (!features?.length) return "";
  return `
    <section class="project-detail__section reveal">
      <h2>Funcionalidades principales</h2>
      <ul>
        ${features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>
    </section>
  `;
}

function renderGallery(gallery) {
  if (!gallery?.length) return "";
  return `
    <section class="project-detail__section reveal">
      <h2>Galería</h2>
      <div class="project-detail__gallery">
        ${gallery
          .map(
            (src) =>
              `<img src="../${escapeHtml(src)}" alt="Captura del proyecto" loading="lazy" data-lightbox>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderVideo(videoEmbed) {
  if (!videoEmbed || !String(videoEmbed).trim()) return "";

  const source = String(videoEmbed).trim();

  if (isLocalVideoPath(source)) {
    const mime = getVideoMimeType(source);
    return `
      <section class="project-detail__section reveal">
        <h2>Video demostrativo</h2>
        <div class="project-detail__video">
          <video controls playsinline preload="metadata">
            <source src="../${escapeHtml(source)}" type="${mime}">
            Tu navegador no soporta la reproducción de video.
          </video>
        </div>
      </section>
    `;
  }

  const embedUrl = toEmbedUrl(source);
  if (!embedUrl) return "";

  return `
    <section class="project-detail__section reveal">
      <h2>Video demostrativo</h2>
      <div class="project-detail__video">
        <iframe
          src="${escapeHtml(embedUrl)}"
          title="Video del proyecto"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy">
        </iframe>
      </div>
    </section>
  `;
}

function isLocalVideoPath(path) {
  return /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(path);
}

function getVideoMimeType(path) {
  const ext = path.split(".").pop()?.toLowerCase().split("?")[0];
  const types = {
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
    ogg: "video/ogg",
  };
  return types[ext] || "video/mp4";
}

function toEmbedUrl(url) {
  if (url.includes("youtube.com/watch")) {
    const id = new URL(url).searchParams.get("v");
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1]?.split("?")[0];
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }
  if (url.includes("youtube.com/embed")) return url;
  if (url.includes("vimeo.com")) {
    const id = url.split("vimeo.com/")[1]?.split("?")[0];
    return id ? `https://player.vimeo.com/video/${id}` : null;
  }
  return url;
}

function renderProjectLinks(links) {
  const items = [];

  if (isValidLink(links.github)) {
    items.push(linkButton("GitHub", links.github, icons.github));
  }
  if (isValidLink(links.demo)) {
    items.push(linkButton("Demo en línea", links.demo, icons.external));
  }
  if (isValidLink(links.video)) {
    items.push(linkButton("Video", links.video, icons.video));
  }
  if (isValidLink(links.documentation)) {
    items.push(linkButton("Documentación", links.documentation, icons.file));
  }

  return items.join("");
}

function linkButton(label, href, icon) {
  return `<a href="${escapeHtml(href)}" class="btn btn--secondary" target="_blank" rel="noopener noreferrer">${icon} ${escapeHtml(label)}</a>`;
}

function infoItem(label, value) {
  return `
    <div class="project-detail__info-item">
      <p class="project-detail__info-label">${escapeHtml(label)}</p>
      <p class="project-detail__info-value">${escapeHtml(value)}</p>
    </div>
  `;
}

function renderNotFound(container, message) {
  container.innerHTML = `
    <div class="container project-detail__not-found">
      <h1 class="section__title">Proyecto no encontrado</h1>
      <p class="section__subtitle">${message}</p>
      <br>
      <a href="../index.html#proyectos" class="btn btn--primary">${icons.arrowLeft} Volver a proyectos</a>
    </div>
  `;
}

function initGalleryLightbox() {
  const images = document.querySelectorAll("[data-lightbox]");
  if (!images.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `<button class="lightbox__close" aria-label="Cerrar">&times;</button><img src="" alt="Vista ampliada">`;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector("img");
  const closeBtn = lightbox.querySelector(".lightbox__close");

  images.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightbox.classList.add("is-open");
    });
  });

  closeBtn.addEventListener("click", () => lightbox.classList.remove("is-open"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("is-open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.remove("is-open");
  });
}
