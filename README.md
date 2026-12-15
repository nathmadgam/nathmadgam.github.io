# Nathaniel Madrid, software developer

The source for <https://nathmadgam.github.io/>, the portfolio of Nathaniel Madrid:
software developer with nine years of programming, Chief Technology Officer of DATAL Projects and
lead developer of Burgeran! for Cly Games. The work runs from Roblox game systems in
Luau to company websites, real-time web apps on Cloudflare and desktop security tools.

Plain HTML, CSS and ES modules. No framework, no build step, no dependencies.

**[Open the site](https://nathmadgam.github.io/)** | [Start a project](https://datalprojects.com/contact) | [Cynex Services on Discord](https://discord.gg/Pnjjkc6FHY)

<p align="center">
  <a href="https://nathmadgam.github.io/"><img src="./assets/readme/site-preview.webp" width="100%" alt="The first screen of the site: a white page with a dotted background, the headline I build the software your business runs on with the second half in green, and a tabbed panel showing a project picture."></a>
</p>

## What the page shows

1. **Hero.** Headline, a short introduction, Start a Project, and a tabbed panel that cycles
   through a business website, a real-time system, a desktop tool, a Roblox game and civic portals.
2. **Services.** Rows for each kind of work with tech tags and the projects behind them.
3. **Selected work.** Every project as a card, filterable by Web, Real-time, Desktop and Roblox.
   Recordings play on hover; selecting a card opens a full view with the brief, what was built,
   stack, role and links. FESCA and Nature UI are shown as labelled illustrations.
4. **Why clients work with me**, the **four stages** with the contract viewer, **tools**,
   **reviews**, **about** (timeline, certifications, companies, BetterGov portals), **FAQ** and contact.

## Design rules

**Colour.** Matches DATAL Projects: white ground, ink `#0c1a13`, green `#0f7a45` for actions,
mint `#f3f8f3` bands and a lime `#c6f432` contact band.

**Type.** Plus Jakarta Sans for headings and Inter for text, self-hosted in `assets/fonts/`.

**Layout.** The DATAL Projects system: sticky glass navigation, hairline rows, 2px corners,
card grids and alternating white and mint sections.

**Motion.** The hero panel rotates, sections rise in as they enter, cards lift and play on
hover, stats count up once. `prefers-reduced-motion` turns the motion off.

**Copy.** Short sentences, sentence case, no dashes as punctuation and no dot separators.

## Structure

```
index.html             markup, metadata and the inline SVG icon sprite
assets/css/styles.css  design tokens and all component styles
assets/js/app.js       rendering and behaviour (ES module)
assets/js/data.js      case studies, project index, games, ventures, reviews and more
assets/work/           case study screenshots and illustrations (1200x750 WebP)
assets/thumbs/         designed demo thumbnails (1200x675 WebP)
assets/fonts/          self-hosted Plus Jakarta Sans and Inter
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
