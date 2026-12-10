# Nathaniel Madrid, software developer

The source for <https://nathmadgam.github.io/>, the portfolio of Nathaniel Madrid:
software developer with nine years of programming, Chief Technology Officer of DATAL Projects and
lead developer of Burgeran! for Cly Games. The work runs from Roblox game systems in
Luau to company websites, real-time web apps on Cloudflare and desktop security tools.

Plain HTML, CSS and ES modules. No framework, no build step, no dependencies.

**[Open the site](https://nathmadgam.github.io/)** | [Start a project](https://datalprojects.com/contact) | [Cynex Services on Discord](https://discord.gg/Pnjjkc6FHY)

<p align="center">
  <a href="https://nathmadgam.github.io/"><img src="./assets/readme/site-preview.webp" width="100%" alt="The first screen of the site: dark ground, the name Nathaniel Madrid in a heavy monospace face with a rotating line beneath it, and a demo recording drawn live in characters on the right."></a>
</p>

## What the page shows

1. **Hero.** Name, Chief Technology Officer of DATAL Projects, a rotating line of what he
   builds, and a reel that draws the demo recordings live in characters. Hover shows the
   real footage; buttons switch recordings.
2. **Work.** Every project as a picture tile, filterable by Web, Real-time, Desktop and
   Roblox. Hover plays the recording silently; selecting a tile opens a full view with the
   brief, what was built, stack, client, role and links. FESCA and Nature UI are shown as
   labelled illustrations.
3. **Client reviews**, **how I work** with the contract viewer, **about** (timeline,
   certifications, companies, communities, BetterGov portals) and **start a project**.

## Design rules

**Colour.** Dark ground `#0b0d0c`, raised `#111513`, ink `#e9f2ea`, one green accent
`#7dd68f` for actions and light. No glows.

**Type.** Martian Mono, self-hosted in `assets/fonts/`.

**Surfaces.** No outlined boxes or square icons. Grouping comes from spacing, raised
grounds and soft shadows.

**Motion.** Headings decode once as they enter, tiles lift and play on hover, the reel
renders at about 18 frames a second while visible. `prefers-reduced-motion` turns the
motion off.

**Copy.** Short sentences, sentence case, no dashes as punctuation and no dot separators.

## Structure

```
index.html             markup, metadata and the inline SVG icon sprite
assets/css/styles.css  design tokens and all component styles
assets/js/app.js       rendering and behaviour (ES module)
assets/js/data.js      case studies, project index, games, ventures, reviews and more
assets/work/           case study screenshots and illustrations (1200x750 WebP)
assets/thumbs/         designed demo thumbnails (1200x675 WebP)
assets/fonts/          self-hosted Martian Mono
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
