# Nathaniel Madrid, software developer

The source for <https://nathmadgam.github.io/>, the portfolio of Nathaniel Madrid:
software developer with nine years of programming, Chief Technology Officer of DATAL Projects and
lead developer of Burgeran! for Cly Games. The work runs from Roblox game systems in
Luau to company websites, real-time web apps on Cloudflare and desktop security tools.

Plain HTML, CSS and ES modules. No framework, no build step, no dependencies.

**[Open the site](https://nathmadgam.github.io/)** | [Start a project](https://datalprojects.com/contact) | [Cynex Services on Discord](https://discord.gg/Pnjjkc6FHY)

<p align="center">
  <a href="https://nathmadgam.github.io/"><img src="./assets/readme/site-preview.webp" width="100%" alt="The first screen of the site: a red title band with the name Nathaniel Madrid, Chief Technology Officer of DATAL Projects, and a framed portrait, above the Features and Applications lists."></a>
</p>

## What the page shows

The page is laid out like an engineer's datasheet. A red title band introduces
Nathaniel Madrid, Chief Technology Officer of DATAL Projects, followed by Features,
Applications and a block diagram of the four kinds of work he ships.

1. **Selected work.** Software first, then Roblox. Each entry runs the same stations:
   brief, what was built, stack, client, role and links.
2. **Roblox system demos.** Designed thumbnails cut from the recordings; each opens
   the full video.
3. **Live games**, **all projects**, **client reviews**, **how I work** with the
   contract viewer, **certifications**, **companies and communities** and a **timeline**.
4. **Start a project.** A closing red band with the contact channels.

## Design rules

**Colour.** Bond paper `#fbfbfa`, ink `#16181b`, secondary `#44484f`, gray section
bars `#e7e5df`, and one signal red `#bf331a` for the title band, the closing band and
primary actions.

**Type.** Barlow for text and Barlow Condensed for headings, self-hosted in
`assets/fonts/`.

**Surfaces.** No outlined boxes. Grouping comes from tinted rows, gray section bars
and soft shadows on screenshots.

**Copy.** Short sentences, sentence case, no dashes as punctuation and no dot
separators.

## Structure

```
index.html             markup, metadata and the inline SVG icon sprite
assets/css/styles.css  design tokens and all component styles
assets/js/app.js       rendering and behaviour (ES module)
assets/js/data.js      case studies, project index, games, ventures, reviews and more
assets/work/           case study screenshots (1200x750 WebP)
assets/thumbs/         designed demo thumbnails (1200x675 WebP)
assets/fonts/          self-hosted Barlow and Barlow Condensed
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
