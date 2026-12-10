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
} from "./data.js?v=2026-12-10j";

const CONTACT_EMAIL = "nathanielmadridgaminde@proton.me";
const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(hover: none)").matches;
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const external = url => (/^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "");
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

const INK = [233, 242, 234];
const LIT = [125, 214, 143];
const RAMP = " .`:,;'_^\"><~!ilI;r1tfjxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
const FONT_STACK = '"Martian Mono", ui-monospace, Consolas, monospace';

/* ------------------------------------------------------------ glyph engine */

const sampler = document.createElement("canvas");
const sctx = sampler.getContext("2d", { willReadFrequently: true });

function sample(source, cols, rows, aspect, focus = null) {
  const sw = source.videoWidth || source.naturalWidth || source.width;
  const sh = source.videoHeight || source.naturalHeight || source.height;
  if (!sw || !sh) return null;
  let cw = sw, ch = sw / aspect;
  if (ch > sh) { ch = sh; cw = sh * aspect; }
  const z = focus?.z ?? 1;
  cw /= z; ch /= z;
  const fx = (focus?.x ?? 0.5) * sw, fy = (focus?.y ?? 0.5) * sh;
  const cx = Math.min(Math.max(fx - cw / 2, 0), sw - cw), cy = Math.min(Math.max(fy - ch / 2, 0), sh - ch);
  sampler.width = cols; sampler.height = rows;
  try {
    sctx.drawImage(source, cx, cy, cw, ch, 0, 0, cols, rows);
    const data = sctx.getImageData(0, 0, cols, rows).data;
    const out = new Float32Array(cols * rows);
    for (let i = 0; i < out.length; i++) {
      out[i] = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
    }
    return out;
  } catch (error) {
    return null;
  }
}

function draw(canvas, lum, cols, rows, cell, { light = null, cut = 2, floor = 0, gain = 1 } = {}) {
  const ctx = canvas.getContext("2d");
  const dpr = canvas._dpr || 1;
  const cw = cell * 0.62;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = `500 ${cell}px ${FONT_STACK}`;
  ctx.textBaseline = "top";
  const n = RAMP.length - 1;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let v = lum[y * cols + x];
      if (v > cut) continue;
      v = Math.min(1, Math.max(floor, v * gain));
      let boost = 0;
      if (light) {
        const dx = x * cw + cw / 2 - light.x, dy = y * cell + cell / 2 - light.y;
        boost = Math.exp(-(dx * dx + dy * dy) / (light.r * light.r));
        v = Math.min(1, v + boost * 0.55);
      }
      const ch = RAMP[Math.round(v * n)];
      if (ch === " ") continue;
      const mix = Math.min(1, boost * 1.6);
      const r = INK[0] + (LIT[0] - INK[0]) * mix, g = INK[1] + (LIT[1] - INK[1]) * mix, b = INK[2] + (LIT[2] - INK[2]) * mix;
      ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.28 + v * 0.72})`;
      ctx.fillText(ch, x * cw, y * cell);
    }
  }
}

/** Percentile stretch and a gentle gamma so screenshots keep their shapes. */
function toneMap(lum) {
  const sorted = Float32Array.from(lum).sort();
  const lo = sorted[Math.floor(sorted.length * 0.02)], hi = sorted[Math.floor(sorted.length * 0.98)];
  const span = Math.max(0.04, hi - lo);
  for (let i = 0; i < lum.length; i++) lum[i] = Math.pow(Math.min(1, Math.max(0, (lum[i] - lo) / span)), 0.95) * 0.9;
  return lum;
}

function fit(canvas) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas._dpr = dpr;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  return { w, h };
}

/* -------------------------------------------------------------------- hero */

function setupReel() {
  const reel = qs("[data-reel]");
  if (!reel) return;
  const screen = qs(".reel-screen", reel);
  const video = qs(".reel-video", reel);
  const canvas = qs(".reel-glyphs", reel);
  const tag = qs("[data-reel-tag]", reel);
  const buttons = qsa("[data-clip]", reel);
  const cell = 8;
  let size = null, light = null, visible = false, last = 0, clear = false;

  const load = button => {
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    tag.textContent = button.textContent;
    video.src = button.dataset.clip;
    video.addEventListener("loadedmetadata", () => { video.currentTime = Math.min(video.duration * 0.18, 12); }, { once: true });
    if (!reduced) video.play().catch(() => {});
  };

  const frame = now => {
    if (!visible) return;
    if (!clear && now - last > 55 && video.readyState >= 2) {
      last = now;
      const cols = Math.floor(size.w / (cell * 0.62)), rows = Math.floor(size.h / cell);
      const lum = sample(video, cols, rows, size.w / size.h);
      if (lum) draw(canvas, toneMap(lum), cols, rows, cell, { light, floor: 0.03 });
    }
    requestAnimationFrame(frame);
  };

  document.fonts.ready.then(() => {
    size = fit(canvas);
    new ResizeObserver(() => { size = fit(canvas); }).observe(canvas);
    load(buttons[0]);
    if (reduced) {
      video.addEventListener("loadeddata", () => {
        const cols = Math.floor(size.w / (cell * 0.62)), rows = Math.floor(size.h / cell);
        const lum = sample(video, cols, rows, size.w / size.h);
        if (lum) draw(canvas, toneMap(lum), cols, rows, cell, {});
      }, { once: true });
      return;
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { video.play().catch(() => {}); requestAnimationFrame(frame); }
      else video.pause();
    }).observe(screen);
  });

  buttons.forEach(button => button.addEventListener("click", () => load(button)));
  screen.addEventListener("pointermove", event => {
    const r = canvas.getBoundingClientRect();
    light = { x: event.clientX - r.left, y: event.clientY - r.top, r: 90 };
  });
  if (!touch) {
    screen.addEventListener("pointerenter", () => { clear = true; screen.classList.add("is-clear"); });
    screen.addEventListener("pointerleave", () => { clear = false; light = null; screen.classList.remove("is-clear"); });
  } else {
    screen.addEventListener("click", () => { clear = !clear; screen.classList.toggle("is-clear", clear); });
    const hint = qs("[data-reel-hint]", reel);
    if (hint) hint.textContent = "Recordings rendered live in characters. Tap the screen to see the real footage.";
  }
}

function setupRotor() {
  const el = qs("[data-rotor]");
  if (!el) return;
  const words = ["company websites", "real-time systems", "desktop security tools", "Roblox games"];
  if (reduced) return;
  const glyphs = "@#$%&*+=?<>/{}[]01";
  let i = 0;
  const swap = () => {
    i = (i + 1) % words.length;
    const text = words[i];
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 600);
      const shown = Math.floor(text.length * t);
      el.textContent = text.slice(0, shown) + [...text.slice(shown)].map(ch => (ch === " " ? " " : glyphs[(Math.random() * glyphs.length) | 0])).join("");
      if (t < 1) requestAnimationFrame(tick); else el.textContent = text;
    };
    requestAnimationFrame(tick);
  };
  setInterval(swap, 2600);
}

/* ------------------------------------------------------------------- tiles */

const CATEGORY = {
  "Eco-Green Construction": "web",
  "Faber & Fortis Construction Co.": "web",
  "BetterGov LGU portals": "web",
  "FESCA Remote Reception": "realtime",
  "DPLocker": "desktop",
};
const SHAPE = {
  "Eco-Green Construction": "wide",
  "Faber & Fortis Construction Co.": "tall",
  "FESCA Remote Reception": "wide",
  "Burgeran!": "big",
  "Tumbang Preso": "wide",
  "Map Voting": "tall",
  "Global Donation Board": "wide",
  "Tycoon Framework": "wide",
};
const WORD = { "FESCA Remote Reception": "FESCA", "Nature UI": "NATURE" };

const items = [
  ...caseStudies.map(study => ({
    kind: "case", id: study.name, title: study.name, meta: `${study.kind}, ${study.year}`,
    cat: CATEGORY[study.name] ?? "roblox", image: study.image, video: study.video, data: study,
  })),
  ...projects.map(project => ({
    kind: "demo", id: project.title, title: project.title, meta: `${project.category}, ${project.year}`,
    cat: "roblox", image: project.poster, video: project.video, data: project,
  })),
];

function renderTiles() {
  const grid = qs("[data-tiles]");
  if (!grid) return;
  grid.innerHTML = items.map((item, index) => `
    <button type="button" class="tile${SHAPE[item.id] ? ` tile-${SHAPE[item.id]}` : ""}" data-index="${index}" data-cat="${item.cat}" aria-label="${esc(item.title)}, ${esc(item.meta)}. Open details">
      <span class="tile-media">
        ${item.image ? `<img src="${esc(item.image)}" alt="" loading="lazy">` : `<span class="tile-word" aria-hidden="true">${esc(WORD[item.id] ?? item.title.split(" ")[0])}</span>`}
        ${item.video ? `<video muted loop playsinline preload="none" data-src="${esc(item.video)}"></video>` : ""}
      </span>
      <span class="tile-cap">
        <strong>${esc(item.title)}</strong>
        <span>${esc(item.meta)}${item.video ? `<em>${icon("play")}Video</em>` : ""}</span>
      </span>
    </button>`).join("");

  ["all", "web", "realtime", "desktop", "roblox"].forEach(cat => {
    const el = qs(`[data-count="${cat}"]`);
    if (el) el.textContent = String(cat === "all" ? items.length : items.filter(i => i.cat === cat).length);
  });

  qsa(".tile", grid).forEach(tile => setupTile(tile, items[Number(tile.dataset.index)]));
}

function setupTile(tile, item) {
  const media = qs(".tile-media", tile);
  const video = qs("video", tile);
  if (video) {
    const play = () => {
      if (reduced) return;
      if (!video.src) video.src = video.dataset.src;
      video.play().then(() => media.classList.add("is-playing")).catch(() => {});
    };
    const stop = () => { video.pause(); media.classList.remove("is-playing"); };
    if (touch) {
      new IntersectionObserver(([entry]) => (entry.intersectionRatio > 0.7 ? play() : stop()), { threshold: [0, 0.7] }).observe(tile);
    } else {
      tile.addEventListener("pointerenter", play);
      tile.addEventListener("pointerleave", stop);
      tile.addEventListener("focus", play);
      tile.addEventListener("blur", stop);
    }
  }
  tile.addEventListener("click", () => openSheet(item));
}

function setupTouchCopy() {
  if (!touch) return;
  const hint = qs(".work-hint");
  if (hint) hint.textContent = "Videos play silently when a project reaches the middle of the screen. Tap any project for the full view.";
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
    qsa(".tile").forEach(tile => {
      const show = cat === "all" || tile.dataset.cat === cat;
      tile.hidden = !show;
      if (show && !reduced) {
        tile.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
          { duration: 460, delay: Math.min(shown, 8) * 45, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" });
      }
      if (show) shown++;
    });
  });
}

/* ------------------------------------------------------------------- sheet */

function openSheet(item) {
  const dialog = qs("[data-sheet]");
  if (!dialog) return;
  const media = qs("[data-sheet-media]", dialog);
  const d = item.data;
  qs("[data-sheet-kind]", dialog).textContent = item.meta;
  qs("[data-sheet-title]", dialog).textContent = item.title;
  if (item.video) {
    media.innerHTML = `<video src="${esc(item.video)}" controls playsinline autoplay muted poster="${esc(item.image || "")}"></video>`;
  } else if (item.image) {
    media.innerHTML = `<img src="${esc(item.image)}" alt="${esc(d.imageAlt || item.title)}">`;
  } else {
    media.innerHTML = `<span class="tile-word sheet-word" aria-hidden="true">${esc(WORD[item.id] ?? item.title.split(" ")[0])}</span>`;
  }
  let html;
  if (item.kind === "case") {
    const links = d.links.map(l => `<a class="lit-link" href="${esc(l.url)}"${external(l.url)}>${esc(l.label)}${icon("arrow")}</a>`).join("");
    html = `
      <p class="sheet-lede">${esc(d.summary)}</p>
      <div class="sheet-built">${d.points.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <dl class="sheet-facts">
        <div><dt>Stack</dt><dd>${d.stack.map(esc).join(", ")}</dd></div>
        <div><dt>For</dt><dd>${esc(d.client)}</dd></div>
        <div><dt>Role</dt><dd>${esc(d.role)}</dd></div>
      </dl>
      ${d.note ? `<p class="muted">${esc(d.note)}</p>` : ""}
      ${links ? `<p class="sheet-links">${links}</p>` : ""}`;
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
}

/* ------------------------------------------------------------ other blocks */

function renderReviews() {
  const box = qs("[data-quotes]");
  const summary = qs("[data-review-summary]");
  if (!box || !reviews.length) return;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  if (summary) {
    summary.innerHTML = `<span class="stars" role="img" aria-label="${avg.toFixed(1)} out of 5 stars">${icon("star").repeat(Math.round(avg))}</span> ${avg.toFixed(1)} average across ${reviews.length} completed orders on <a href="${esc(reviews[0].platformUrl)}" target="_blank" rel="noopener noreferrer">Fiverr</a>`;
  }
  const ordered = [...reviews].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  box.innerHTML = ordered.map(r => `
    <figure class="quote${r.featured ? " quote-lead" : ""}">
      <blockquote>${esc(r.quote)}</blockquote>
      <figcaption><strong>${esc(r.name)}</strong>${r.repeatClient ? ", repeat client" : ""}<span>${esc(r.location)}, ${esc(r.price)}, ${esc(r.duration)}, ${esc(r.age)}</span></figcaption>
    </figure>`).join("");
}

function renderProcess() {
  const list = qs("[data-process]");
  if (list) list.innerHTML = process.map(s => `<li><strong>${esc(s.title)}</strong><span>${esc(s.description)}</span></li>`).join("");
}

const firstSentence = text => (String(text).match(/^.*?[.!?](?=\s|$)/) ?? [text])[0];
const entity = ({ url, name, description, role, image, fallback, dark }) => `
  <li><a href="${esc(url)}"${external(url)}>
    <span><strong>${esc(name)}</strong><small>${esc(description)}</small></span>
    ${role ? `<em>${esc(role)}</em>` : ""}
  </a></li>`;

function renderNetwork() {
  const v = qs("[data-ventures]");
  const c = qs("[data-community]");
  if (v) v.innerHTML = ventures.map(i => entity({ url: i.url, name: i.name, description: firstSentence(i.description), role: i.role, image: i.logo, dark: i.logoTone === "dark" })).join("");
  if (c) c.innerHTML = [
    ...freelanceProjects.map(i => ({ url: i.url, name: i.name, description: i.description, role: "Freelance", image: i.cachedImage })),
    ...robloxGroups.map(i => ({ url: i.url, name: i.name, description: i.description, role: i.role, image: i.cachedImage ?? i.fallback, fallback: i.fallback })),
    ...discordServers.map(i => ({ url: i.url, name: i.name, description: i.description, role: i.role, image: i.cachedImage ?? i.fallback, fallback: i.fallback })),
    ...publicWork.map(i => ({ url: i.url, name: i.name, description: i.description, image: i.favicon })),
    ...games.filter(g => !items.some(it => it.title === g.name)).map(g => ({ url: g.url, name: g.name, description: `${g.role} for ${g.creator}`, role: "Live game", image: g.cachedImage ?? g.fallback, fallback: g.fallback })),
  ].map(entity).join("");
  qsa("img[data-fallback]").forEach(img => img.addEventListener("error", () => {
    if (!img.src.endsWith(img.dataset.fallback)) img.src = img.dataset.fallback;
  }, { once: true }));
}

/* ------------------------------------------------------------------ motion */

function setupDecode() {
  const heads = qsa("[data-decode]");
  if (reduced || !("IntersectionObserver" in window)) return;
  const glyphs = "@#$%&*+=?<>/{}[]01";
  const run = el => {
    const text = el.dataset.text;
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 700);
      const shown = Math.floor(text.length * t);
      el.textContent = text.slice(0, shown) + [...text.slice(shown)].map(ch => (ch === " " ? " " : glyphs[(Math.random() * glyphs.length) | 0])).join("");
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = text;
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    io.unobserve(entry.target);
    run(entry.target);
  }), { threshold: 0.6 });
  heads.forEach(h => {
    h.dataset.text = h.textContent;
    h.setAttribute("aria-label", h.textContent);
    io.observe(h);
  });
}

function setupField() {
  const canvas = qs("[data-field]");
  if (!canvas) return;
  const cell = 14;
  let cols = 0, rows = 0, lum = new Float32Array(0), light = null, visible = false, last = 0;
  const build = () => {
    const size = fit(canvas);
    cols = Math.ceil(size.w / (cell * 0.62));
    rows = Math.ceil(size.h / cell);
    lum = new Float32Array(cols * rows).map(() => Math.random() * 0.22);
    draw(canvas, lum, cols, rows, cell, { light });
  };
  const frame = now => {
    if (!visible) return;
    if (now - last > 70) {
      last = now;
      for (let i = 0; i < lum.length / 40; i++) lum[(Math.random() * lum.length) | 0] = Math.random() * 0.22;
      draw(canvas, lum, cols, rows, cell, { light });
    }
    requestAnimationFrame(frame);
  };
  document.fonts.ready.then(() => {
    build();
    new ResizeObserver(build).observe(canvas);
    if (reduced) return;
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestAnimationFrame(frame);
    }).observe(canvas);
  });
  canvas.parentElement.addEventListener("pointermove", event => {
    const r = canvas.getBoundingClientRect();
    light = { x: event.clientX - r.left, y: event.clientY - r.top, r: 160 };
  });
  canvas.parentElement.addEventListener("pointerleave", () => { light = null; });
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

renderTiles();
renderReviews();
renderProcess();
renderNetwork();
setupFilters();
setupSheet();
setupHeader();
setupMobileNav();
setupContract();
setupTouchCopy();
setupCopyEmail();
setupReel();
setupRotor();
setupDecode();
setupField();
