# Nathaniel Madrid, software developer

The source for <https://nathmadgam.github.io/>, the portfolio of Nathaniel Madrid:
software developer with nine years of programming, Chief Technology Officer of DATAL Projects and
lead developer of Burgeran! for Cly Games. The work runs from Roblox game systems in
Luau to company websites, real-time web apps on Cloudflare and desktop security tools.

Plain HTML, CSS and ES modules. No framework, no build step, no dependencies.

**[Open the site](https://nathmadgam.github.io/)** | [Start a project](https://datalprojects.com/contact) | [Cynex Services on Discord](https://discord.gg/Pnjjkc6FHY)

<p align="center">
  <a href="https://nathmadgam.github.io/"><img src="./assets/readme/site-preview.webp" width="100%" alt="The site in its light default: warm paper background, the name in a serif on the left, and the Selected work section opening on the Eco-Green case study on the right."></a>
</p>

## What the page shows

The left column holds who I am, the facts and a sticky table of contents. The right
column is the work, one entry per kind of work on a single timeline.

1. **Selected work.** Case studies for client and product work: Eco-Green
   Construction, Faber & Fortis, FESCA Remote Reception, DPLocker, the BetterGov LGU
   portals and Nature UI. Each has a summary, what was built, client, role and stack.
2. **Project index.** The main projects in one table: year, project, type and role.
3. **Burgeran!** Live on Roblox, with its chaptered systems demo.
4. **Live games**, **businesses**, **system demos**, **studios and communities**,
   **client reviews**, **how I work**, **certifications** and the **contract**.
5. **Volunteering** and **contact**.

## Design rules

**Colour.** Warm paper `#f6f4ef`, near-black ink `#17181c`, secondary text `#464950`,
borders `#d9d4c8`, and one deep navy accent `#1f3a68` for primary buttons, the
timeline and marks. The dark theme uses `#111317` with a soft blue accent `#a9bfe8`.

**Type.** Newsreader for headings and Inter for everything else.

**Surfaces.** Flat, with 6px radii for controls and 10px for cards and media. Case
study screenshots carry a light shadow so they read as captured pages.

**Copy.** Short sentences, sentence case, no dashes as punctuation and no dot
separators.

**Motion.** One reveal: a short fade and 16px rise. With `prefers-reduced-motion`
everything renders in its final state.

## Theming

Both palettes are CSS custom properties at the top of `styles.css`. Light is the
default. Dark is applied from `data-theme="dark"` on the root element, set by the
header toggle and stored in `localStorage`. An inline script in `index.html` applies
the saved theme before first paint.

## Structure

```
index.html             markup, metadata and the inline SVG icon sprite
assets/css/styles.css  design tokens and all component styles
assets/js/app.js       rendering and behaviour (ES module)
assets/js/data.js      case studies, project index, games, ventures, reviews and more
assets/work/           case study screenshots (1200x750 WebP)
assets/posters/        video poster frames
assets/cached-media/   Roblox, Discord and venture images
assets/contract-pages/ contract page previews
assets/fallbacks/      SVG placeholders used if a bitmap fails to load
images/                portrait, favicons and the Cynex Services logo
videos/                project demo recordings
downloads/             the client agreement PDF
```

## Editing content

Content lives in `assets/js/data.js`. A new case study is one entry in
`caseStudies`, an optional screenshot in `assets/work/`, and a row in
`projectIndex`. When a stylesheet or script changes, bump its `?v=` query in
`index.html`.

## Local preview

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.
