(() => {
  "use strict";
  const data = window.SITE_DATA;
  if (!data) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const setText = (selector, value) => { const node = $(selector); if (node && value != null) node.textContent = value; };
  const safeUrl = (value) => {
    try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? url.href : ""; }
    catch { return ""; }
  };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  const icon = {
    arrow: '<svg viewBox="0 0 24 24" width=50 height:50 fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9.02h2.97v9.43ZM6.45 7.73a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.72h-2.96v-4.59c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.67H9.23V9.02h2.84v1.29h.04c.4-.74 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.53v5.14Z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  };
  const canonical = $("link[rel=canonical]");
  if (canonical && safeUrl(data.seo.url)) canonical.href = safeUrl(data.seo.url);
  setText("[data-brand]", data.identity.brand);
  setText("[data-name]", data.identity.displayName);
  setText("[data-role]", data.identity.role);
  setText("[data-location]", data.identity.location);
  setText("[data-availability]", data.identity.availability);
  setText("[data-footer-note]", data.footer.note);
  const headline = $("[data-headline]");
  if (headline) headline.innerHTML = data.identity.headline;
  const intro = $("[data-introduction]");
  if (intro) intro.textContent = data.identity.introduction;
  const initials = $("[data-initials]");
  if (initials) initials.textContent = data.identity.initials;
  const aboutTitle = $("[data-about-title]");
  if (aboutTitle) aboutTitle.textContent = data.about.title;
  const aboutParagraphs = $("[data-about-paragraphs]");
  if (aboutParagraphs) aboutParagraphs.innerHTML = data.about.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("");
  const facts = $("[data-facts]");
  if (facts) facts.innerHTML = data.about.facts.map(item => `<div class="fact-item"><strong>${escapeHtml(item.value)}</strong><span>${escapeHtml(item.label)}</span></div>`).join("");
  const experience = $("[data-experience]");
  if (experience) experience.innerHTML = data.experience.map(item => `
    <article class="timeline-card reveal">
      <span class="timeline-date">${escapeHtml(item.period)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p class="subline">${escapeHtml(item.organization)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</p>
      <p>${escapeHtml(item.description)}</p>
      ${item.tags?.length ? `<div class="tag-list">${item.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
    </article>`).join("");
  const education = $("[data-education]");
  if (education) education.innerHTML = data.education.map(item => `
    <article class="timeline-card reveal">
      <span class="timeline-date">${escapeHtml(item.period)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p class="subline">${escapeHtml(item.organization)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</p>
      <p>${escapeHtml(item.description)}</p>
    </article>`).join("");
  const projects = $("[data-projects]");
  if (projects) {
    if (!data.projects.length) {
      projects.innerHTML = `<article class="project-card"><span class="project-icon">${icon.code}</span><h3>Projets à venir</h3><p>Cette rubrique est prête à accueillir vos réalisations. Ajoutez vos projets dans <code>assets/js/site-data.js</code>.</p></article>`;
    } else {
      projects.innerHTML = data.projects.map(project => `
        <article class="project-card reveal">
          <span class="project-icon">${icon.code}</span>
          <h3>${escapeHtml(project.name)}</h3>
          <p>${escapeHtml(project.description)}</p>
          ${project.url && safeUrl(project.url) ? `<a class="project-link" href="${safeUrl(project.url)}" target="_blank" rel="noopener noreferrer">Voir le projet ${icon.arrow}</a>` : ""}
          ${project.tags?.length ? `<div class="tag-list">${project.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
        </article>`).join("");
    }
  }
  const social = $("[data-social-links]");
  if (social) {
    const links = [
      { key: "github", label: "GitHub", detail: "Code et dépôts", icon: icon.github },
      { key: "linkedin", label: "LinkedIn", detail: "Profil professionnel", icon: icon.linkedin }
    ].filter(item => safeUrl(data.links[item.key]));
    if (data.contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact.email)) {
      links.unshift({ key: "email", label: "E-mail", detail: data.contact.email, icon: icon.mail, href: `mailto:${data.contact.email}` });
    }
    social.innerHTML = links.map(item => {
      const href = item.href || safeUrl(data.links[item.key]);
      return `<a class="contact-link" href="${escapeHtml(href)}" ${item.key !== "email" ? 'target="_blank" rel="noopener noreferrer"' : ""}><span class="link-icon">${item.icon}</span><span><strong>${escapeHtml(item.label)}</strong><small>${escapeHtml(item.detail)}</small></span></a>`;
    }).join("");
  }
  const year = $("#current-year");
  if (year) year.textContent = new Date().getFullYear();
  const menuButton = $(".menu-toggle");
  const nav = $(".nav-wrap");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    nav?.classList.toggle("is-open", open);
  });
  $$(".primary-nav a").forEach(link => link.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Ouvrir le menu");
  }));
  const themeButton = $("#theme-toggle");
  const root = document.documentElement;
  const savedTheme = (() => { try { return localStorage.getItem("kelly-theme"); } catch { return null; } })();
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  const syncThemeIcon = () => {
    const isLight = root.dataset.theme === "light";
    themeButton?.setAttribute("aria-label", isLight ? "Activer le thème sombre" : "Activer le thème clair");
    themeButton?.setAttribute("title", isLight ? "Thème sombre" : "Thème clair");
    if (themeButton) themeButton.innerHTML = isLight
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5 8.5 8.5 0 1 0 20.5 14.3Z"/></svg>';
  };
  syncThemeIcon();
  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("kelly-theme", root.dataset.theme); } catch { /* stockage indisponible : le thème reste actif pour cette session */ }
    syncThemeIcon();
  });
  const backTop = $(".back-to-top");
  const onScroll = () => backTop?.classList.toggle("is-visible", window.scrollY > 500);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("is-visible"));
  const sectionObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$(".primary-nav a").forEach(link => {
          if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" }) : null;
  $$("main section[id]").forEach(section => sectionObserver?.observe(section));
})();
