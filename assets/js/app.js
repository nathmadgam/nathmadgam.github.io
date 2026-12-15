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
} from "./data.js?v=2026-12-15a";

const CONTACT_EMAIL = "nathanielmadridgaminde@proton.me";
const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const external = url => (/^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "");
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const pad = n => String(n).padStart(2, "0");

const CATEGORY = {
  "Eco-Green Construction": "web",
  "Faber & Fortis Construction Co.": "web",
  "BetterGov LGU portals": "web",
  "FESCA Remote Reception": "realtime",
  "DPLocker": "desktop",
};

const items = [
  ...caseStudies.map(study => ({
    kind: "case", title: study.name, type: study.kind, year: study.year,
    cat: CATEGORY[study.name] ?? "roblox", image: study.image, video: study.video, data: study,
  })),
  ...projects.map(project => ({
    kind: "demo", title: project.title, type: project.category, year: project.year,
    cat: "roblox", image: project.poster, video: project.video, data: project,
  })),
];

/* -------------------------------------------------------------- work list */

function renderWork() {
  const list = qs("[data-work-list]");
  if (!list) return;
  list.innerHTML = items.map((item, i) => `
    <li data-cat="${item.cat}">
      <button type="button" class="work-row" data-index="${i}" data-peek-src="${esc(item.image || "")}">
        <span class="work-num">${pad(i + 1)}</span>
        <span class="work-thumb">${item.image ? `<img src="${esc(item.image)}" alt="" loading="lazy" width="120" height="80">` : ""}</span>
        <span class="work-name">${esc(item.title)}</span>
        <span class="work-meta"><span>${esc(item.type)}</span><span>${esc(item.year)}</span></span>
        <span class="circle work-go" aria-hidden="true">${icon("arrow")}</span>
      </button>
    </li>`).join("");
  const count = qs("[data-work-count]");
  if (count) count.textContent = `(${pad(items.length)})`;
  list.addEventListener("click", event => {
    const row = event.target.closest(".work-row");
    if (row) openSheet(items[Number(row.dataset.index)]);
  });
  setupPeek(list);
}

/** A floating preview of the project follows the pointer over the list. */
function setupPeek(list) {
  const peek = qs("[data-peek]");
  if (!peek || !finePointer) return;
  let x = 0, y = 0, cx = 0, cy = 0, raf = 0, on = false;
  const loop = () => {
    cx += (x - cx) * (reduced ? 1 : 0.18);
    cy += (y - cy) * (reduced ? 1 : 0.18);
    peek.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    if (on) raf = requestAnimationFrame(loop);
  };
  list.addEventListener("pointermove", event => {
    x = event.clientX + 160; y = event.clientY;
    const row = event.target.closest(".work-row");
    const src = row?.dataset.peekSrc;
    if (src) {
      if (!peek.src.endsWith(src)) peek.src = src;
      peek.classList.add("is-on");
      if (!on) { on = true; cx = x; cy = y; raf = requestAnimationFrame(loop); }
    } else {
      peek.classList.remove("is-on");
    }
  });
  list.addEventListener("pointerleave", () => { on = false; cancelAnimationFrame(raf); peek.classList.remove("is-on"); });
}

function setupFilters() {
  const bar = qs("[data-filters]");
  if (!bar) return;
  bar.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const cat = button.dataset.filter;
    qsa("[data-filter]", bar).forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    let shown = 0;
    qsa("[data-work-list] > li").forEach(li => {
      const show = cat === "all" || li.dataset.cat === cat;
      li.hidden = !show;
      if (show && !reduced) {
        li.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
          { duration: 420, delay: Math.min(shown, 8) * 40, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" });
      }
      if (show) shown++;
    });
  });
}

/* ------------------------------------------------------------------ sheet */

function openSheet(item) {
  const dialog = qs("[data-sheet]");
  if (!dialog || !item) return;
  const d = item.data;
  qs("[data-sheet-title]", dialog).textContent = item.title;
  qs("[data-sheet-kind]", dialog).textContent = `${item.type}, ${item.year}`;
  const media = qs("[data-sheet-media]", dialog);
  media.innerHTML = item.video
    ? `<video src="${esc(item.video)}" controls playsinline autoplay muted poster="${esc(item.image || "")}"></video>`
    : `<img src="${esc(item.image)}" alt="${esc(d.imageAlt || item.title)}">`;
  let html;
  if (item.kind === "case") {
    const links = d.links.map(l => `<a class="btn-dark" href="${esc(l.url)}"${external(l.url)}>${esc(l.label)}${icon("arrow")}</a>`).join("");
    html = `
      <p class="sheet-lede">${esc(d.summary)}</p>
      <div class="sheet-built">${d.points.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <dl class="sheet-facts">
        <div><dt>Stack</dt><dd>${d.stack.map(esc).join(", ")}</dd></div>
        <div><dt>For</dt><dd>${esc(d.client)}</dd></div>
        <div><dt>Role</dt><dd>${esc(d.role)}</dd></div>
      </dl>
      ${d.note ? `<p class="muted small">${esc(d.note)}</p>` : ""}
      ${links ? `<div class="sheet-links">${links}</div>` : ""}`;
  } else {
    html = `
      <p class="sheet-lede">${esc(d.description)}</p>
      <dl class="sheet-facts"><div><dt>Systems</dt><dd>${d.tags.map(esc).join(", ")}</dd></div></dl>`;
  }
  qs("[data-sheet-content]", dialog).innerHTML = html;
  dialog.showModal();
}

function setupSheet() {
  const dialog = qs("[data-sheet]");
  if (!dialog) return;
  qs("[data-sheet-close]", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    const v = qs("video", dialog);
    if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
  });
  qsa("[data-open]").forEach(el => el.addEventListener("click", () => openSheet(items.find(i => i.title === el.dataset.open))));
  qsa("[data-video]").forEach(el => el.addEventListener("click", () => openSheet(items.find(i => i.video === el.dataset.video))));
}

/* ----------------------------------------------------------- other blocks */

function renderQuotes() {
  const box = qs("[data-quotes]");
  if (!box) return;
  const ordered = [...reviews].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 6);
  box.innerHTML = ordered.map(r => `
    <figure class="card quote${r.featured ? " quote-lead" : ""}" data-reveal>
      <span class="stars" role="img" aria-label="${r.rating} out of 5 stars">${icon("star").repeat(r.rating)}</span>
      <blockquote>${esc(r.quote)}</blockquote>
      <figcaption><strong>${esc(r.name)}</strong>${r.repeatClient ? ", repeat client" : ""}<span>${esc(r.location)}, ${esc(r.price)}, ${esc(r.duration)}</span></figcaption>
    </figure>`).join("");
}

function renderProcess() {
  const list = qs("[data-process]");
  if (list) list.innerHTML = process.map(s => `<li><strong>${esc(s.title)}</strong><span>${esc(s.description)}</span></li>`).join("");
}

const firstSentence = text => (String(text).match(/^.*?[.!?](?=\s|$)/) ?? [text])[0];

function renderNetwork() {
  const list = qs("[data-network]");
  if (!list) return;
  const rows = [
    ...ventures.map(i => ({ url: i.url, name: i.name, meta: i.role })),
    ...freelanceProjects.map(i => ({ url: i.url, name: i.name, meta: "Freelance, Roblox studio" })),
    ...robloxGroups.map(i => ({ url: i.url, name: i.name, meta: i.role })),
    ...discordServers.map(i => ({ url: i.url, name: i.name, meta: `${i.role}, Discord` })),
    ...publicWork.map(i => ({ url: i.url, name: i.name, meta: i.description })),
    ...games.filter(g => !items.some(it => it.title === g.name)).map(g => ({ url: g.url, name: g.name, meta: `${g.role}, ${g.creator}` })),
  ];
  list.innerHTML = rows.map(r => `<li><a href="${esc(r.url)}"${external(r.url)}><strong>${esc(r.name)}</strong><span>${esc(r.meta)}</span>${icon("arrow")}</a></li>`).join("");
}

/* ------------------------------------------------------------------ motion */

function setupReveal() {
  const els = qsa("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) return;
  const later = els.filter(el => el.getBoundingClientRect().top > innerHeight * 0.9);
  if (!later.length) return;
  later.forEach(el => el.classList.add("reveal-later"));
  document.documentElement.classList.add("can-reveal");
  const io = new IntersectionObserver(entries => {
    let i = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      entry.target.style.transitionDelay = `${Math.min(i++, 6) * 60}ms`;
      entry.target.classList.add("is-in");
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  later.forEach(el => io.observe(el));
}

function setupCounters() {
  const stats = qsa("[data-count]");
  if (reduced || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    io.unobserve(entry.target);
    const el = entry.target, end = Number(el.dataset.count), suffix = el.dataset.suffix ?? "";
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 1200);
      const v = Math.round(end * (1 - Math.pow(1 - t, 3)));
      el.textContent = `${v}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  stats.forEach(el => io.observe(el));
}

/* --------------------------------------------------------------- behaviour */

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
  nav.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !nav.hidden) { setOpen(false); toggle.focus(); } });
}

function setupContract() {
  const contract = qs("[data-contract]");
  if (!contract) return;
  const viewport = qs("[data-contract-viewport]", contract);
  const current = qs("[data-contract-current]", contract);
  const prev = qs("[data-contract-prev]", contract);
  const next = qs("[data-contract-next]", contract);
  const pages = qsa("[data-contract-page]", contract);
  let index = 0;
  const sync = () => { current.textContent = String(index + 1); prev.disabled = index === 0; next.disabled = index === pages.length - 1; };
  const go = t => {
    index = Math.min(Math.max(t, 0), pages.length - 1);
    viewport.scrollTo({ left: pages[index].offsetLeft - viewport.offsetLeft, behavior: reduced ? "auto" : "smooth" });
    sync();
  };
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  const observer = new IntersectionObserver(entries => {
    const a = entries.filter(e => e.isIntersecting).sort((x, y) => y.intersectionRatio - x.intersectionRatio)[0];
    if (a) { index = pages.indexOf(a.target); sync(); }
  }, { root: viewport, threshold: 0.6 });
  pages.forEach(p => observer.observe(p));
  sync();
}

function setupCopyEmail() {
  const button = qs("[data-copy-email]");
  const label = qs("[data-copy-label]", button ?? document);
  if (!button || !label) return;
  const original = label.textContent;
  let timer = 0;
  button.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(CONTACT_EMAIL); ok = true; } catch (e) { ok = false; }
    label.textContent = ok ? "Email address copied" : CONTACT_EMAIL;
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = original; }, 2400);
  });
}

renderWork();
renderQuotes();
renderProcess();
renderNetwork();
setupFilters();
setupSheet();
setupHeader();
setupMobileNav();
setupContract();
setupCopyEmail();
setupReveal();
setupCounters();
