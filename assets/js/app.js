import {
  ventures,
  projects,
  games,
  freelanceProjects,
  publicWork,
  process,
  robloxGroups,
  discordServers,
  reviews,
  caseStudies,
  projectIndex,
} from "./data.js?v=2026-12-10c";

const CONTACT_EMAIL = "nathanielmadridgaminde@proton.me";

const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const esc = value =>
  String(value).replace(/[&<>"']/g, ch =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

const slug = text => String(text).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const external = url => (/^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "");

const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

function withFallbacks(root) {
  qsa("img[data-fallback]", root).forEach(image => {
    image.addEventListener("error", () => {
      if (!image.src.endsWith(image.dataset.fallback)) image.src = image.dataset.fallback;
    }, { once: true });
  });
}

function renderNotes() {
  const list = qs("[data-notes]");
  if (!list) return;
  list.innerHTML = caseStudies.map(study => {
    const id = `note-${slug(study.name)}`;
    let figure = "";
    if (study.image) {
      const img = `<img src="${esc(study.image)}" alt="${esc(study.imageAlt || "")}" width="1200" height="750">`;
      const media = study.video
        ? `<button class="note-media" type="button" data-video="${esc(study.video)}" data-title="${esc(study.name)}" aria-label="Play the ${esc(study.name)} recording">${img}<span class="play-tag">${icon("play")}Play recording</span></button>`
        : `<div class="note-media">${img}</div>`;
      figure = `<figure class="note-figure">${media}<figcaption>${esc(study.imageAlt || study.name)}</figcaption></figure>`;
    }
    const links = study.links.length
      ? study.links.map(link => `<a class="row-link" href="${esc(link.url)}"${external(link.url)}>${esc(link.label)}</a>`).join("")
      : `<span class="muted">${esc(study.note || "Available on request")}</span>`;
    return `
    <article class="note${figure ? "" : " note-text"}" id="${id}" aria-labelledby="${id}-title">
      <header class="note-head">
        <h3 id="${id}-title">${esc(study.name)}</h3>
        <p class="note-meta">${esc(study.kind)}, <span class="num">${esc(study.year)}</span></p>
      </header>
      <div class="note-body">
        ${figure}
        <dl class="stations">
          <div><dt>Brief</dt><dd>${esc(study.summary)}</dd></div>
          <div><dt>Built</dt><dd><ul>${study.points.map(point => `<li>${esc(point)}</li>`).join("")}</ul></dd></div>
          <div><dt>Stack</dt><dd class="stack">${study.stack.map(esc).join(", ")}</dd></div>
          <div><dt>For</dt><dd>${esc(study.client)}</dd></div>
          <div><dt>Role</dt><dd>${esc(study.role)}</dd></div>
          <div><dt>See it</dt><dd class="note-links">${links}</dd></div>
        </dl>
      </div>
      ${study.note && study.links.length ? `<p class="note-foot">${esc(study.note)}</p>` : ""}
    </article>`;
  }).join("");
}

function renderDemos() {
  const list = qs("[data-demos]");
  if (!list) return;
  const lead = projects.find(project => project.title === "Tycoon Framework") ?? projects[0];
  const rest = projects.filter(project => project !== lead);
  const media = project => `
      <button class="figure-media" type="button" data-video="${esc(project.video)}" data-title="${esc(project.title)}" aria-label="Play the ${esc(project.title)} recording">
        <img src="${esc(project.poster)}" alt="" width="1200" height="675">
        <span class="play-tag">${icon("play")}Play</span>
      </button>`;
  const copy = (project, level) => `
      <div class="demo-copy">
        <${level} class="demo-title">${esc(project.title)}</${level}>
        <p class="demo-meta">${esc(project.category)}, <span class="num">${esc(project.year)}</span></p>
        <p class="demo-text">${esc(project.description)}</p>
        <p class="stack">${project.tags.map(esc).join(", ")}</p>
      </div>`;
  list.innerHTML = `
    <article class="demo-lead">${media(lead)}${copy(lead, "h3")}</article>
    <div class="demo-rows">${rest.map(project => `<article class="demo-row">${media(project)}${copy(project, "h3")}</article>`).join("")}</div>`;
}

function renderGames() {
  const body = qs("[data-games]");
  if (!body) return;
  body.innerHTML = games.map(game => `
    <tr>
      <th scope="row"><span class="game-cell"><img src="${esc(game.cachedImage ?? game.fallback)}" data-fallback="${esc(game.fallback)}" alt="" width="64" height="36" loading="lazy" decoding="async">${esc(game.name)}</span></th>
      <td>${esc(game.creator)}</td>
      <td>${esc(game.role)}</td>
      <td><a class="row-link" href="${esc(game.url)}" target="_blank" rel="noopener noreferrer">Play<span class="visually-hidden"> ${esc(game.name)} on Roblox (opens in a new tab)</span></a></td>
    </tr>`).join("");
  withFallbacks(body);
}

function renderIndex() {
  const body = qs("[data-project-index]");
  if (!body) return;
  body.innerHTML = projectIndex.map(row => {
    const name = row.url ? `<a href="${esc(row.url)}"${external(row.url)}>${esc(row.name)}</a>` : esc(row.name);
    return `<tr><td class="num">${esc(row.year)}</td><th scope="row">${name}<span class="cell-sub">${esc(row.kind)}, ${esc(row.role)}</span></th><td class="hide-sm">${esc(row.kind)}</td><td class="hide-sm">${esc(row.role)}</td></tr>`;
  }).join("");
}

function renderReviews() {
  const list = qs("[data-reviews]");
  const summary = qs("[data-review-summary]");
  if (!list || !reviews.length) return;
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  if (summary) {
    summary.innerHTML = `<span class="stars" role="img" aria-label="${average.toFixed(1)} out of 5 stars">${icon("star").repeat(Math.round(average))}</span>
      <span><span class="num">${average.toFixed(1)}</span> average across <span class="num">${reviews.length}</span> completed orders on <a href="${esc(reviews[0].platformUrl)}" target="_blank" rel="noopener noreferrer">Fiverr</a></span>`;
  }
  const ordered = [...reviews].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  list.innerHTML = ordered.map(review => `
    <figure class="review${review.featured ? " review-lead" : ""}">
      <blockquote>${esc(review.quote)}</blockquote>
      <figcaption>
        <strong>${esc(review.name)}</strong>${review.repeatClient ? ", repeat client" : ""}
        <span>${esc(review.location)}, ${esc(review.price)}, ${esc(review.duration)}, ${esc(review.age)}</span>
      </figcaption>
    </figure>`).join("");
}

function renderProcess() {
  const list = qs("[data-process]");
  if (!list) return;
  list.innerHTML = process.map(step => `<div><dt>${esc(step.title)}</dt><dd>${esc(step.description)}</dd></div>`).join("");
}

const firstSentence = text => (String(text).match(/^.*?[.!?](?=\s|$)/) ?? [text])[0];

const entity = ({ url, name, description, role, image, fallback, dark }) => `
  <li>
    <a href="${esc(url)}"${external(url)}>
      <img${dark ? ' class="on-ink"' : ""} src="${esc(image)}"${fallback ? ` data-fallback="${esc(fallback)}"` : ""} alt="" width="40" height="40" loading="lazy" decoding="async">
      <span class="entity-copy"><strong>${esc(name)}</strong><span>${esc(description)}</span></span>
      ${role ? `<span class="entity-role">${esc(role)}</span>` : ""}
    </a>
  </li>`;

function renderNetwork() {
  const v = qs("[data-ventures]");
  const f = qs("[data-freelance]");
  const c = qs("[data-community]");
  if (v) v.innerHTML = ventures.map(item => entity({ url: item.url, name: item.name, description: firstSentence(item.description), role: item.role, image: item.logo, dark: item.logoTone === "dark" })).join("");
  if (f) f.innerHTML = [...freelanceProjects.map(item => ({ ...item, image: item.cachedImage })), ...publicWork.map(item => ({ ...item, image: item.favicon }))]
    .map(item => entity({ url: item.url, name: item.name, description: item.description, image: item.image })).join("");
  if (c) c.innerHTML = [...robloxGroups, ...discordServers]
    .map(item => entity({ url: item.url, name: item.name, description: item.description, role: item.role, image: item.cachedImage ?? item.fallback, fallback: item.fallback })).join("");
  qsa("[data-ventures], [data-freelance], [data-community]").forEach(withFallbacks);
}

function setupHeader() {
  const header = qs("[data-header]");
  if (!header) return;
  const sync = () => header.classList.toggle("is-stuck", scrollY > 8);
  sync();
  addEventListener("scroll", sync, { passive: true });
}

function setupMobileNav() {
  const toggle = qs("[data-menu-toggle]");
  const nav = qs("[data-mobile-nav]");
  if (!toggle || !nav) return;
  const setOpen = open => {
    nav.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = icon(open ? "x" : "menu");
  };
  toggle.addEventListener("click", () => setOpen(nav.hidden));
  nav.addEventListener("click", event => { if (event.target.closest("a")) setOpen(false); });
  addEventListener("keydown", event => {
    if (event.key === "Escape" && !nav.hidden) { setOpen(false); toggle.focus(); }
  });
  matchMedia("(min-width: 900px)").addEventListener("change", event => { if (event.matches) setOpen(false); });
}

function setupScrollSpy() {
  const links = qsa('.runhead-nav a[href^="#"]');
  if (!links.length || !("IntersectionObserver" in window)) return;
  const ids = new Set(links.map(link => link.hash.slice(1)));
  const sections = qsa("main section[id]").filter(section => ids.has(section.id));
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => (entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id)));
    const current = sections.find(section => visible.has(section.id))?.id;
    links.forEach(link => {
      if (current && link.hash === `#${current}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));
}

function setupPlayer() {
  const dialog = qs("[data-player]");
  if (!dialog) return;
  const video = qs("[data-player-video]", dialog);
  const title = qs("[data-player-title]", dialog);
  const close = qs("[data-player-close]", dialog);
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-video]");
    if (!trigger) return;
    title.textContent = trigger.dataset.title ?? "Recording";
    video.src = trigger.dataset.video;
    dialog.showModal();
    video.play().catch(() => {});
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
}

function setupContract() {
  const contract = qs("[data-contract]");
  if (!contract) return;
  const viewport = qs("[data-contract-viewport]", contract);
  const current = qs("[data-contract-current]", contract);
  const previous = qs("[data-contract-prev]", contract);
  const next = qs("[data-contract-next]", contract);
  const pages = qsa("[data-contract-page]", contract);
  let index = 0;
  const sync = () => {
    current.textContent = String(index + 1);
    previous.disabled = index === 0;
    next.disabled = index === pages.length - 1;
  };
  const goTo = target => {
    index = Math.min(Math.max(target, 0), pages.length - 1);
    viewport.scrollTo({ left: pages[index].offsetLeft - viewport.offsetLeft, behavior: reducedMotion.matches ? "auto" : "smooth" });
    sync();
  };
  previous.addEventListener("click", () => goTo(index - 1));
  next.addEventListener("click", () => goTo(index + 1));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const active = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;
      index = pages.indexOf(active.target);
      sync();
    }, { root: viewport, threshold: 0.6 });
    pages.forEach(page => observer.observe(page));
  }
  sync();
}

function setupCopyEmail() {
  const button = qs("[data-copy-email]");
  const label = qs("[data-copy-label]", button ?? document);
  if (!button || !label) return;
  const original = label.textContent;
  let timer = 0;
  button.addEventListener("click", async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      copied = true;
    } catch (error) { copied = false; }
    label.textContent = copied ? "Email address copied" : CONTACT_EMAIL;
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = original; }, 2400);
  });
}

renderNotes();
renderDemos();
renderGames();
renderIndex();
renderReviews();
renderProcess();
renderNetwork();

setupHeader();
setupMobileNav();
setupScrollSpy();
setupPlayer();
setupContract();
setupCopyEmail();

document.documentElement.classList.add("is-ready");
