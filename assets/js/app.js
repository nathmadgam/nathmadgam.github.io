import {
  ventures,
  projects,
  games,
  freelanceProjects,
  publicWork,
  robloxGroups,
  discordServers,
  reviews,
  caseStudies,
} from "./data.js?v=2026-12-15e";

const CONTACT_EMAIL = "nathanielmadridgaminde@proton.me";
const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const external = url => (/^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "");
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const LOGOS = {
  "HTML": "html5", "CSS": "css", "JavaScript": "javascript", "TypeScript": "typescript", "Vite": "vite",
  "Cloudflare Workers": "cloudflareworkers", "Durable Objects": "cloudflare", "WebRTC": "webrtc",
  "WebSockets": "sockets", "SMTP": "mail", "Go": "go", "AES-256-GCM": "lock", "scrypt": "key",
  "TOTP": "otp", "NSIS": "nsis", "Luau": "luau", "Roblox Studio": "robloxstudio", "ProfileStore": "profile",
  "DataStore": "db", "PathfindingService": "route", "UI state": "layout", "Git": "git", "GitHub": "github",
  "GitHub Pages": "github", "Claude Code": "claude",
};
const logo = name => (LOGOS[name] ? `<svg class="logo" aria-hidden="true"><use href="#l-${LOGOS[name]}"></use></svg>` : "");

function decorateLogos() {
  qsa("[data-logos] li, [data-logos] dd > span").forEach(el => {
    if (el.querySelector(".logo")) return;
    const name = el.textContent.trim();
    if (LOGOS[name]) el.insertAdjacentHTML("afterbegin", logo(name));
  });
}

const firstSentence = text => (String(text).match(/^.*?[.!?](?=\s|$)/) ?? [text])[0];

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
const byTitle = title => items.find(i => i.title === title);

/* ---------------------------------------------------------------- showcase */

const SHOWCASE = [
  { label: "Business Website", title: "Eco-Green Construction" },
  { label: "Real-time System", title: "FESCA Remote Reception" },
  { label: "Desktop Tool", title: "DPLocker" },
  { label: "Roblox Game", title: "Burgeran!" },
  { label: "Civic Portals", title: "BetterGov LGU portals" },
];

function setupShowcase() {
  const root = qs("[data-showcase]");
  if (!root) return;
  const tabs = qs("[data-showcase-tabs]", root);
  const frame = qs("[data-showcase-frame]", root);
  const caption = qs("[data-showcase-caption]", root);
  const open = qs("[data-showcase-open]", root);
  let index = 0, timer = 0, touched = false;

  tabs.innerHTML = SHOWCASE.map((s, i) => `<button type="button" role="tab" id="sc-tab-${i}" aria-selected="${i === 0}" aria-controls="sc-panel" data-i="${i}">${esc(s.label)}</button>`).join("");
  frame.id = "sc-panel";
  frame.setAttribute("role", "tabpanel");

  const show = i => {
    index = (i + SHOWCASE.length) % SHOWCASE.length;
    const item = byTitle(SHOWCASE[index].title);
    qsa("button", tabs).forEach((b, k) => b.setAttribute("aria-selected", String(k === index)));
    frame.setAttribute("aria-labelledby", `sc-tab-${index}`);
    frame.innerHTML = `<img src="${esc(item.image)}" alt="${esc(item.data.imageAlt || item.title)}" width="1200" height="750"><figcaption><strong>${esc(item.title)}</strong><span>${esc(item.data.client || item.type)}</span></figcaption>`;
    caption.textContent = firstSentence(item.data.summary || item.data.description);
    if (!reduced) { frame.classList.remove("is-swapping"); void frame.offsetWidth; frame.classList.add("is-swapping"); }
  };
  const stop = () => { touched = true; clearInterval(timer); };

  tabs.addEventListener("click", e => {
    const b = e.target.closest("button[data-i]");
    if (b) { stop(); show(Number(b.dataset.i)); }
  });
  tabs.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    stop(); show(index + (e.key === "ArrowRight" ? 1 : -1));
    qsa("button", tabs)[index].focus();
  });
  frame.addEventListener("click", () => openSheet(byTitle(SHOWCASE[index].title)));
  open.addEventListener("click", () => openSheet(byTitle(SHOWCASE[index].title)));
  show(0);

  if (!reduced) {
    timer = setInterval(() => { if (!touched && !document.hidden) show(index + 1); }, 6000);
    root.addEventListener("pointerenter", () => clearInterval(timer));
    root.addEventListener("pointerleave", () => {
      if (touched) return;
      clearInterval(timer);
      timer = setInterval(() => { if (!document.hidden) show(index + 1); }, 6000);
    });
  }
}

/* ---------------------------------------------------------------- services */

const SERVICES = [
  {
    title: "Business websites",
    text: "Fast sites that work on every phone, show up in search and send enquiries straight to the team.",
    tech: ["HTML", "CSS", "Cloudflare Workers"],
    work: ["Eco-Green Construction", "Faber & Fortis Construction Co.", "BetterGov LGU portals"],
  },
  {
    title: "Real-time systems",
    text: "Browser to browser video, live presence and call routing, with no phone lines or app store.",
    tech: ["WebRTC", "Durable Objects", "WebSockets"],
    work: ["FESCA Remote Reception"],
  },
  {
    title: "Desktop and security tools",
    text: "Encrypted tools that keep files private on hardware you carry, with verified updates.",
    tech: ["Go", "AES-256-GCM", "TOTP"],
    work: ["DPLocker"],
  },
  {
    title: "Roblox games",
    text: "Full games with economies, saved progress, NPCs and live events, with game state kept on the server.",
    tech: ["Luau", "Roblox Studio", "ProfileStore"],
    work: ["Burgeran!", "Grow and Ride a Pet", "Tumbang Preso"],
  },
  {
    title: "Game systems and interfaces",
    text: "Reusable systems for other studios: menus, voting, pathfinding, leaderboards and frameworks.",
    tech: ["Luau", "DataStore", "UI state"],
    work: ["Nature UI", "Interactive Main Menu", "Map Voting", "Global Donation Board", "Enemy Nextbot", "Tycoon Framework", "Rock Stacking"],
  },
];

function renderServices() {
  const list = qs("[data-services]");
  if (!list) return;
  list.innerHTML = SERVICES.map(s => `
    <li data-reveal>
      <div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
        <ul class="tags">${s.tech.map(t => `<li>${logo(t)}${esc(t)}</li>`).join("")}</ul>
      </div>
      <div class="svc-work">${s.work.map(byTitle).filter(Boolean).map(item => `
        <button type="button" data-open="${esc(item.title)}"><img src="${esc(item.image)}" alt="" width="52" height="34" loading="lazy">${esc(item.title)}</button>`).join("")}
      </div>
    </li>`).join("");
  list.addEventListener("click", e => {
    const b = e.target.closest("[data-open]");
    if (b) openSheet(byTitle(b.dataset.open));
  });
}

/* -------------------------------------------------------------------- work */

function renderWork() {
  const grid = qs("[data-work-grid]");
  if (!grid) return;
  grid.innerHTML = items.map((item, i) => `
    <li data-cat="${item.cat}">
      <button type="button" class="work-card" data-index="${i}">
        <span class="work-media">
          <img src="${esc(item.image)}" alt="" loading="lazy" width="1200" height="750">
          ${item.video ? `<span class="play">${icon("play")}Recording</span>` : ""}
        </span>
        <span class="work-body">
          <span class="work-kind">${esc(item.type)}</span>
          <span class="work-title">${esc(item.title)}</span>
          <span class="work-go" aria-hidden="true">${icon("arrow")}</span>
          <span class="work-year">${esc(item.year)}</span>
        </span>
      </button>
    </li>`).join("");

  for (const cat of ["all", "web", "realtime", "desktop", "roblox"]) {
    const el = qs(`[data-filter-count="${cat}"]`);
    if (el) el.textContent = String(items.filter(i => cat === "all" || i.cat === cat).length);
  }

  grid.addEventListener("click", e => {
    const card = e.target.closest(".work-card");
    if (card) openSheet(items[Number(card.dataset.index)]);
  });

  if (finePointer && !reduced) {
    grid.addEventListener("pointerover", e => {
      const card = e.target.closest(".work-card");
      if (!card || card.contains(e.relatedTarget)) return;
      const item = items[Number(card.dataset.index)];
      if (!item.video) return;
      const media = qs(".work-media", card);
      let v = qs("video", media);
      if (!v) {
        v = document.createElement("video");
        Object.assign(v, { src: item.video, muted: true, loop: true, playsInline: true, preload: "auto" });
        v.setAttribute("aria-hidden", "true");
        media.append(v);
      }
      v.play().then(() => media.classList.add("is-playing")).catch(() => {});
    });
    grid.addEventListener("pointerout", e => {
      const card = e.target.closest(".work-card");
      if (!card || card.contains(e.relatedTarget)) return;
      const media = qs(".work-media", card);
      const v = qs("video", media);
      media.classList.remove("is-playing");
      if (v) v.pause();
    });
  }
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
    qsa("[data-work-grid] > li").forEach(li => {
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
    const links = d.links.map((l, i) => `<a class="btn ${i === 0 ? "btn-green" : "btn-line"}" href="${esc(l.url)}"${external(l.url)}>${esc(l.label)}${icon("out")}</a>`).join("");
    html = `
      <p>${esc(d.summary)}</p>
      <div class="sheet-built">${d.points.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <dl class="sheet-facts">
        <div><dt>Stack</dt><dd>${d.stack.map(esc).join(", ")}</dd></div>
        <div><dt>For</dt><dd>${esc(d.client)}</dd></div>
        <div><dt>Role</dt><dd>${esc(d.role)}</dd></div>
      </dl>
      ${d.note ? `<p class="sheet-note">${esc(d.note)}</p>` : ""}
      ${links ? `<div class="sheet-links">${links}</div>` : ""}`;
  } else {
    html = `
      <p>${esc(d.description)}</p>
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

/* ------------------------------------------------------------------ stages */

const MILESTONES = [
  {
    title: "Brief and scope", sub: "Agreement and Schedule A", doc: "Schedule A",
    text: "You describe what you need. We agree what gets built in Phase 1 and Phase 2, the dates, the revisions and the price.",
    steps: ["You send a brief by email, Discord or the DATAL Projects contact page.", "I write the scope for both halves, with acceptance criteria.", "We both sign the agreement and Schedule A."],
    receive: "A signed scope and a fixed price split into two equal payments.",
  },
  {
    title: "First 50% to start", sub: "Proof of payment", doc: "Form B",
    text: "You pay the first half and record it in the contract with your proof of payment. Work starts when I confirm it has cleared.",
    steps: ["You pay 50% by the method in Schedule A.", "You add the amount, reference and proof to Form B.", "I confirm receipt and Phase 1 starts that day."],
    receive: "A dated receipt in the contract and a start date.",
  },
  {
    title: "Phase 1", sub: "Build and review", doc: "Review builds",
    text: "I build the Phase 1 deliverables and share progress as it happens. You review the work against the scope.",
    steps: ["A working version comes early, then grows.", "You review it against the Phase 1 acceptance criteria.", "Revisions within the agreed rounds are fixed."],
    receive: "Review builds or previews of the Phase 1 work.",
  },
  {
    title: "Midpoint sign-off", sub: "Both signatures", doc: "Form C",
    text: "Nothing moves on until we both sign that Phase 1 matches the scope. You are not asked to pay the second half before that.",
    steps: ["Each Phase 1 deliverable is ticked as accepted.", "Anything carried into Phase 2 is written down.", "We both sign Form C."],
    receive: "A signed record that Phase 1 is complete.",
  },
  {
    title: "Second 50%", sub: "Proof of payment", doc: "Form D",
    text: "With the midpoint signed, you pay the second half and record it the same way. Phase 2 starts when I confirm it.",
    steps: ["You pay the remaining 50%.", "You add the amount, reference and proof to Form D.", "I confirm receipt and Phase 2 starts that day."],
    receive: "A dated receipt in the contract and the Phase 2 start date.",
  },
  {
    title: "Phase 2 and handover", sub: "Final sign-off", doc: "Form E",
    text: "I finish and deliver Phase 2. When you accept it, everything is handed over and the licence to the work becomes yours.",
    steps: ["Phase 2 is built, reviewed and revised.", "Source, access and setup notes are handed over.", "We both sign Form E and the project is complete."],
    receive: "The source, the access, the licence and notes on how to extend it.",
  },
];

function setupStages() {
  const tabs = qs("[data-stage-tabs]");
  const panel = qs("[data-stage-panel]");
  if (!tabs || !panel) return;
  tabs.innerHTML = MILESTONES.map((s, i) => `
    <li><button type="button" role="tab" id="stage-${i}" aria-controls="stage-panel" aria-selected="${i === 0}" data-i="${i}">
      <span>${i + 1}</span><strong>${esc(s.title)}</strong><em>${esc(s.sub)}</em>
    </button></li>`).join("");
  panel.id = "stage-panel";
  panel.setAttribute("role", "tabpanel");
  let index = 0;
  const show = i => {
    index = (i + MILESTONES.length) % MILESTONES.length;
    const s = MILESTONES[index];
    qsa("button", tabs).forEach((b, k) => b.setAttribute("aria-selected", String(k === index)));
    panel.setAttribute("aria-labelledby", `stage-${index}`);
    panel.innerHTML = `
      <p class="stage-doc">Step ${index + 1} of ${MILESTONES.length}<span>${esc(s.doc)}</span></p>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      <ol>${s.steps.map(t => `<li><span>${esc(t)}</span></li>`).join("")}</ol>
      <p class="receive"><strong>What you receive:</strong> ${esc(s.receive)}</p>
      <div class="stage-progress" aria-hidden="true">${MILESTONES.map((_, k) => `<i class="${k <= index ? "on" : ""}"></i>`).join("")}</div>`;
    if (!reduced) { panel.classList.remove("is-swapping"); void panel.offsetWidth; panel.classList.add("is-swapping"); }
  };
  tabs.addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (b) show(Number(b.dataset.i)); });
  tabs.addEventListener("keydown", e => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    show(index + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1));
    qsa("button", tabs)[index].focus();
  });
  show(0);
}

/* ----------------------------------------------------------- other blocks */

function renderQuotes() {
  const box = qs("[data-quotes]");
  if (!box) return;
  const ordered = [...reviews].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 6);
  box.innerHTML = ordered.map(r => `
    <figure class="review${r.featured ? " is-lead" : ""}" data-reveal>
      <span class="stars" role="img" aria-label="${r.rating} out of 5 stars">${icon("star").repeat(r.rating)}</span>
      <blockquote>${esc(r.quote)}</blockquote>
      <figcaption><strong>${esc(r.name)}${r.repeatClient ? ", repeat client" : ""}</strong>${esc(r.location)}, ${esc(r.price)}, ${esc(r.duration)}</figcaption>
    </figure>`).join("");
}

function renderNetwork() {
  const list = qs("[data-network]");
  if (!list) return;
  const rows = [
    ...ventures.map(i => ({ url: i.url, name: i.name, meta: i.role })),
    ...robloxGroups.map(i => ({ url: i.url, name: i.name, meta: i.role })),
    ...freelanceProjects.map(i => ({ url: i.url, name: i.name, meta: "Freelance, Roblox studio" })),
    ...discordServers.map(i => ({ url: i.url, name: i.name, meta: `${i.role}, Discord` })),
    ...publicWork.map(i => ({ url: i.url, name: i.name, meta: i.description })),
    ...games.filter(g => !items.some(it => it.title === g.name)).map(g => ({ url: g.url, name: g.name, meta: `${g.role}, ${g.creator}` })),
  ];
  list.innerHTML = rows.map(r => `<li><a href="${esc(r.url)}"${external(r.url)}><strong>${esc(r.name)}</strong><span>${esc(r.meta)}</span></a></li>`).join("");
}

/* ------------------------------------------------------------------ motion */

function setupReveal() {
  qsa(".commit-list li, .tools > div, .about-grid article, .cert-grid > li, .work-grid > li").forEach(el => el.setAttribute("data-reveal", ""));
  const els = qsa("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) return;
  const later = els.filter(el => el.getBoundingClientRect().top > innerHeight * 0.9);
  if (!later.length) return;
  later.forEach(el => el.classList.add("reveal-later"));
  const show = (el, delay = 0) => {
    if (el.classList.contains("is-in")) return;
    el.style.transitionDelay = `${delay}ms`;
    el.classList.add("is-in");
    setTimeout(() => { el.style.transitionDelay = ""; }, 1200);
  };
  // Content is only hidden once the observer has proved it runs, so nothing can stay invisible.
  let armed = false;
  const io = new IntersectionObserver(entries => {
    if (!armed) { armed = true; document.documentElement.classList.add("can-reveal"); }
    let i = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      show(entry.target, Math.min(i++, 6) * 60);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  later.forEach(el => io.observe(el));
  // Backstop for throttled observers: anything already on screen is shown on scroll.
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      later.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) { io.unobserve(el); show(el); } });
    });
  }, { passive: true });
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
      const t = Math.min(1, (now - start) / 1100);
      el.textContent = `${Math.round(end * (1 - Math.pow(1 - t, 3)))}${suffix}`;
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
  const sync = () => header.classList.toggle("is-stuck", header.getBoundingClientRect().top <= 0 && scrollY > 40);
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
  qsa("[data-copy-email]").forEach(button => {
    const label = qs("[data-copy-label]", button) ?? button;
    const original = label.textContent;
    let timer = 0;
    button.addEventListener("click", async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(CONTACT_EMAIL); ok = true; } catch (e) { ok = false; }
      label.textContent = ok ? "Email address copied" : CONTACT_EMAIL;
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = original; }, 2400);
    });
  });
}

decorateLogos();
setupShowcase();
renderServices();
renderWork();
renderQuotes();
renderNetwork();
setupFilters();
setupSheet();
setupStages();
setupHeader();
setupMobileNav();
setupContract();
setupCopyEmail();
setupReveal();
setupCounters();
