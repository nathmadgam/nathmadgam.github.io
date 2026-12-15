# Nathaniel Madrid, software developer

The source for <https://nathmadgam.github.io/>, the portfolio of Nathaniel Madrid:
software developer with nine years of programming, Chief Technology Officer of DATAL Projects and
lead developer of Burgeran! for Cly Games. The work runs from Roblox game systems in
Luau to company websites, real-time web apps on Cloudflare and desktop security tools.

Plain HTML, CSS and ES modules. No framework, no build step, no dependencies.

**[Open the site](https://nathmadgam.github.io/)** | [Start a project](https://datalprojects.com/contact) | [Cynex Services on Discord](https://discord.gg/Pnjjkc6FHY)

<p align="center">
  <a href="https://nathmadgam.github.io/"><img src="./assets/readme/site-preview.webp" width="100%" alt="The first screen of the site: a warm light grey page of rounded cards with a pill header, an intro card with a small portrait and the headline, an about card, a green demo card, a CV card and large project pictures."></a>
</p>

## What the page shows

1. **Intro grid.** A bento of cards: portrait and headline, a short about with View My Work,
   the Burgeran! systems demo, the CV download, two large project pictures and expertise.
2. **Selected work.** Every project as a numbered row with a thumbnail, filterable by Web,
   Real-time, Desktop and Roblox. Hovering shows a floating preview; selecting a row opens a
   full view with the recording or picture, brief, what was built, stack, role and links.
   FESCA and Nature UI are shown as labelled illustrations.
3. **Client reviews**, **how I work** with the contract viewer, **about** (timeline,
   certifications, companies, communities, BetterGov portals) and **start a project**.

## Design rules

**Colour.** Warm grey ground `#ebeae7`, card `#f8f8f6`, near black `#161616` for
buttons and the contact card, one green accent `#1f8a5b`.

**Type.** Geist, self-hosted in `assets/fonts/`.

**Layout.** A bento grid of rounded cards, a numbered work list with picture
previews, a stats card and a dark contact card. No outlined boxes or square icons.

**Motion.** Cards rise in as they enter, work rows show a floating preview on hover,
stats count up once. `prefers-reduced-motion` turns the motion off.

**Copy.** Short sentences, sentence case, no dashes as punctuation and no dot separators.

## Structure

```
index.html             markup, metadata and the inline SVG icon sprite
assets/css/styles.css  design tokens and all component styles
assets/js/app.js       rendering and behaviour (ES module)
assets/js/data.js      case studies, project index, games, ventures, reviews and more
assets/work/           case study screenshots and illustrations (1200x750 WebP)
assets/thumbs/         designed demo thumbnails (1200x675 WebP)
assets/fonts/          self-hosted Geist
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
