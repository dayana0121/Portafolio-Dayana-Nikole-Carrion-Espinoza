/**
 * Renderizado dinámico de la página principal.
 */
import { profile } from "../data/profile.js";
import { skills } from "../data/skills.js";
import { projects } from "../data/projects.js";
import { timeline, timelineTypeLabels } from "../data/timeline.js";
import { escapeHtml, icons, skillCategoryIcons, isValidLink } from "../utils/helpers.js";

export function renderHomePage() {
  populateMeta();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderTimeline();
  renderContact();
  renderFooter();
  renderHeader();
}

function populateMeta() {
  document.title = profile.seo.title;

  setMeta("description", profile.seo.description);
  setMeta("og:title", profile.seo.title, "property");
  setMeta("og:description", profile.seo.description, "property");
  setMeta("og:type", "website", "property");
  setMeta("og:url", profile.seo.url, "property");
  setMeta("og:image", profile.seo.url ? `${profile.seo.url}/${profile.seo.ogImage}` : profile.seo.ogImage, "property");
  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:title", profile.seo.title);
  setMeta("twitter:description", profile.seo.description);
}

function setMeta(name, content, attr = "name") {
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function renderHeader() {
  const logo = document.querySelector("[data-profile-name-short]");
  if (logo) {
    const firstName = profile.name.split(" ")[0] || profile.name;
    logo.innerHTML = `${escapeHtml(firstName)}`;
  }
}

function renderHero() {
  const container = document.getElementById("hero-content");
  if (!container) return;

  container.innerHTML = `
    <div class="hero__text reveal">
      <p class="hero__greeting">Hola, soy</p>
      <h1 class="hero__name">${escapeHtml(profile.name)}</h1>
      <p class="hero__title">${escapeHtml(profile.title)}</p>
      <p class="hero__description">${escapeHtml(profile.tagline)}</p>
      <div class="hero__actions">
        <a href="#proyectos" class="btn btn--primary">Ver proyectos</a>
        <a href="#contacto" class="btn btn--secondary">Contactarme</a>
      </div>
    </div>
    <!-- Foto de perfil -->
    `/*
    <div class="hero__photo-wrapper reveal reveal-delay-2">
      <div class="hero__photo">
        <div class="hero__photo-ring" aria-hidden="true"></div>
        <div class="image-placeholder" data-hero-photo>
          [FOTO_PERFIL]<br>
          <small>Coloca tu imagen en assets/images/profile/photo.jpg</small>
        </div>
      </div>
    </div>
  */;

  /* Intentar cargar foto si existe */
  const photoEl = container.querySelector("[data-hero-photo]");
  if (photoEl) {
    const img = new Image();
    img.alt = profile.hero.photoAlt;
    img.onload = () => {
      photoEl.replaceWith(img);
    };
    img.onerror = () => { /* mantener placeholder */ };
    img.src = profile.hero.photo;
  }
}

function renderAbout() {
  const container = document.getElementById("about-content");
  if (!container) return;

  const { about } = profile;

  container.innerHTML = `
    <div class="about__text reveal">
      <p>${escapeHtml(about.intro)}</p>
      <div class="about__tech-tags">
        ${about.technologiesHighlight.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
    </div>
    <div class="about__highlights">
      <div class="about__highlight-card reveal reveal-delay-1">
        <h3>${icons.briefcase} Experiencia</h3>
        <p>${escapeHtml(about.experience)}</p>
      </div>
      <div class="about__highlight-card reveal reveal-delay-2">
        <h3>${icons.user} Forma de trabajar</h3>
        <p>${escapeHtml(about.workStyle)}</p>
      </div>
      <div class="about__highlight-card reveal reveal-delay-3">
        <h3>${icons.book} Aprendizaje continuo</h3>
        <p>${escapeHtml(about.learning)}</p>
      </div>
      <div class="about__highlight-card reveal reveal-delay-4">
        <h3>${icons.heart} Pasión</h3>
        <p>${escapeHtml(about.passion)}</p>
      </div>
    </div>
  `;
}

function renderSkills() {
  const container = document.getElementById("skills-content");
  if (!container) return;

  const categories = Object.entries(skills);

  container.innerHTML = categories
    .map(
      ([key, category], index) => `
    <div class="skills-category reveal reveal-delay-${(index % 4) + 1}">
      <h3 class="skills-category__title">
        <span class="skills-category__icon">${skillCategoryIcons[key] || icons.code}</span>
        ${escapeHtml(category.label)}
      </h3>
      ${category.items
        .map(
          (skill) => `
        <div class="skill-bar">
          <div class="skill-bar__header">
            <span class="skill-bar__name">${escapeHtml(skill.name)}</span>
            <span class="skill-bar__level">${skill.level}%</span>
          </div>
          <div class="skill-bar__track">
            <div class="skill-bar__fill" style="--skill-level: ${skill.level}%"></div>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `
    )
    .join("");
}

function renderProjects() {
  const container = document.getElementById("projects-content");
  if (!container) return;

  if (projects.length === 0) {
    container.innerHTML = `
      <div class="empty-state reveal">
        <div class="empty-state__icon">${icons.code}</div>
        <h3 class="empty-state__title">Proyectos próximamente</h3>
        <p class="empty-state__text">
          Agrega tus proyectos en <code>js/data/projects.js</code>.
          Cada proyecto aparecerá aquí automáticamente con su tarjeta y página de detalle.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="projects__grid">
      ${projects.map((project, index) => renderProjectCard(project, index)).join("")}
    </div>
  `;
}

function renderProjectCard(project, index) {
  const delay = (index % 4) + 1;
  return `
    <article class="card project-card reveal reveal-delay-${delay}">
      <div class="project-card__image">
        ${
          project.image
            ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.name)}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'image-placeholder\\'>[IMAGEN_PROYECTO]</div>'">`
            : `<div class="image-placeholder">[IMAGEN_PROYECTO]</div>`
        }
      </div>
      <div class="project-card__body">
        <div class="project-card__header">
          <h3 class="project-card__title">${escapeHtml(project.name)}</h3>
          ${project.status ? `<span class="tag tag--status">${escapeHtml(project.status)}</span>` : ""}
        </div>
        <p class="project-card__description">${escapeHtml(project.shortDescription)}</p>
        ${
          project.role
            ? `<p class="project-card__role"><strong>Rol:</strong> ${escapeHtml(project.role)}</p>`
            : ""
        }
        <div class="project-card__tech">
          ${(project.technologies || []).map((t) => `<span class="tag tag--outline">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-card__footer">
          <a href="proyecto/?id=${encodeURIComponent(project.slug)}" class="btn btn--primary btn--sm">
            Ver detalles ${icons.external}
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderTimeline() {
  const container = document.getElementById("timeline-content");
  if (!container) return;

  container.innerHTML = timeline
    .map(
      (item, index) => `
    <div class="timeline__item reveal reveal-delay-${(index % 3) + 1}">
      <div class="timeline__marker" aria-hidden="true"></div>
      <div class="timeline__card">
        <span class="timeline__badge">${escapeHtml(timelineTypeLabels[item.type] || item.type)}</span>
        <p class="timeline__date">${escapeHtml(item.date)}</p>
        <h3 class="timeline__title">${escapeHtml(item.title)}</h3>
        <p class="timeline__org">${escapeHtml(item.organization)}</p>
        <p class="timeline__desc">${escapeHtml(item.description)}</p>
      </div>
    </div>
  `
    )
    .join("");
}

function renderContact() {
  const container = document.getElementById("contact-content");
  if (!container) return;

  container.innerHTML = `
    <div class="contact__info reveal">
      <h3>Conversemos</h3>
      <p>¿Tienes una oportunidad laboral o quieres colaborar en un proyecto? Estaré encantada de escucharte.</p>

      <div class="contact__links">
        <a href="mailto:${escapeHtml(profile.email)}" class="contact__link">
          <span class="contact__link-icon">${icons.email}</span>
          <span class="contact__link-text">
            <span>Correo</span>
            <strong>${escapeHtml(profile.email)}</strong>
          </span>
        </a>
        ${
          profile.phone
            ? `<a href="tel:${escapeHtml(profile.phone.replace(/\s/g, ""))}" class="contact__link">
          <span class="contact__link-icon">${icons.phone}</span>
          <span class="contact__link-text">
            <span>Teléfono</span>
            <strong>${escapeHtml(profile.phone)}</strong>
          </span>
        </a>`
            : ""
        }
        <a href="${escapeHtml(profile.linkedin)}" class="contact__link" target="_blank" rel="noopener noreferrer">
          <span class="contact__link-icon">${icons.linkedin}</span>
          <span class="contact__link-text">
            <span>LinkedIn</span>
            <strong>dayana-carrión-espinoza</strong>
          </span>
        </a>
        ${
          isValidLink(profile.github)
            ? `<a href="${escapeHtml(profile.github)}" class="contact__link" target="_blank" rel="noopener noreferrer">
          <span class="contact__link-icon">${icons.github}</span>
          <span class="contact__link-text">
            <span>GitHub</span>
            <strong>${escapeHtml(profile.github.replace(/^https?:\/\/(www\.)?github\.com\//, ""))}</strong>
          </span>
        </a>`
            : ""
        }
      </div>

      <a href="${escapeHtml(profile.cvUrl)}" class="btn btn--secondary" download>
        ${icons.download} Descargar CV
      </a>
    </div>

    <div class="contact__form-wrapper reveal reveal-delay-2">
      <h3>Enviar mensaje</h3>
      <form id="contact-form" class="contact__form" novalidate>
        <div class="form-group">
          <label class="form-label" for="contact-name">Nombre</label>
          <input type="text" id="contact-name" name="name" class="form-input" required autocomplete="name" placeholder="Ingresa tu nombre">
          <span class="form-error" data-error="name" hidden></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="contact-email">Correo electrónico</label>
          <input type="email" id="contact-email" name="email" class="form-input" required autocomplete="email" placeholder="correo@ejemplo.com">
          <span class="form-error" data-error="email" hidden></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="contact-message">Mensaje</label>
          <textarea id="contact-message" name="message" class="form-textarea" required placeholder="Escribe tu mensaje..."></textarea>
          <span class="form-error" data-error="message" hidden></span>
        </div>
        <button type="submit" class="btn btn--primary">Enviar mensaje</button>
        <div id="form-error" class="form-alert form-alert--error" hidden role="alert"></div>
        <div id="form-success" class="form-alert form-alert--success" hidden role="status"></div>
      </form>
    </div>
  `;
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const { footer: footerData } = profile;

  footer.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div>
          <p class="footer__brand-name">${escapeHtml(profile.name.split(" ")[0] || profile.name)}</p>
          <p class="footer__tagline">${escapeHtml(profile.title)}</p>
        </div>
        <div>
          <h4 class="footer__heading">Enlaces rápidos</h4>
          <nav class="footer__links" aria-label="Enlaces del pie de página">
            ${footerData.quickLinks.map((l) => `<a href="${escapeHtml(l.href)}" class="footer__link">${escapeHtml(l.label)}</a>`).join("")}
          </nav>
        </div>
        <div>
          <h4 class="footer__heading">Redes sociales</h4>
          <div class="footer__social">
            ${footerData.social
              .filter((s) => isValidLink(s.href))
              .map(
                (s) => `
              <a href="${escapeHtml(s.href)}" class="footer__social-link" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}">
                ${icons[s.icon] || icons.external}
              </a>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <p class="footer__copyright">&copy; ${footerData.year} ${escapeHtml(profile.name)}. Todos los derechos reservados.</p>
      </div>
    </div>
  `;
}
