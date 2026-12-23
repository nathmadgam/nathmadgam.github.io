# Nathaniel Madrid, software developer

The source for <https://nathanielmadrid.com/>, the portfolio of Nathaniel Madrid:
software developer with nine years of programming, Chief Technology Officer of DATAL Projects and
lead developer of Burgeran! for Cly Games. The work runs from Roblox game systems in
Luau to company websites, real-time web apps on Cloudflare and desktop security tools.

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.

- **[Open the site](https://nathanielmadrid.com/)**
- [Read the CV](https://nathanielmadrid.com/cv.html)
- [Start a project through DATAL Projects](https://datalprojects.com/contact)

<p align="center">
  <a href="https://nathanielmadrid.com/"><img src="./assets/readme/site-preview.webp" width="100%" alt="The first screen of the site: a black page with the headline I build the software your business runs on, a small round portrait inside the headline, and a project viewer on the right."></a>
</p>

## What the page shows

1. **Hero.** Headline with a small portrait, a short introduction, Start a project, See my work,
   View my CV, and a project viewer that rotates through Burgeran!, Hotel Remote Reception,
   DPLocker and Eco-Green.
2. **Worked with** and four counters.
3. **Selected work.** Ten projects as large alternating rows, eight smaller picture cards and twelve text cards for work without pictures. Open project expands a row in place
   with the role, what was built and live links.
4. **Services**, a **tools** grid, **certifications**, three rotating **reviews**, the
   **timeline** with companies and the Better Paombong portal, the **FAQ**, and a contact block that sends
   new projects to DATAL Projects.
5. **CV** on its own page (`cv.html`), with a Save as PDF button that prints a clean light version.

## Design rules

**Colour.** Black and white. Background `#0a0a0a`, text `#eeeeeb`, cards `#141414`.
Photos are grayscale and turn to colour on hover; on touch screens, when they reach the middle
of the screen.

**Type.** Manrope, thin with bold words in headlines, self-hosted in `assets/fonts/`.

**Layout.** No top menu and no visible section titles (each section has a hidden heading for
screen readers). Sections are separated by soft glow lines. Buttons have small 6px corners.
A floating Start a project button stays in the corner.

**Pictures.** Real screenshots and real gameplay stills only, no illustrations.

**Motion.** Headline words slide in, sections fade up as they enter, counters count once and the
hero viewer and reviews rotate. Nothing scrolls sideways and nothing follows the cursor.
`prefers-reduced-motion` turns the motion off, and content is only hidden for the fade once
the browser can reveal it.

**Copy.** Short sentences, sentence case, no dashes as punctuation, no dot or pipe separators.

## Structure

```
index.html             the portfolio page, its metadata and structured data
cv.html                the CV page
assets/css/noir.css    styles for the portfolio page
assets/css/cv.css      styles for the CV page, including print
assets/js/noir.js      hero viewer, reveals, counters, project expand, reviews
assets/work/           project screenshots and gameplay stills (1600x900 or 1600x1000 WebP)
assets/fonts/          self-hosted Manrope
assets/cached-media/   Roblox, Discord and company images
images/                portrait, favicons and the Cynex Services logo
```

## Editing content

Content is written directly in `index.html`. A new project is one `<article class="proj">`
in the work section and a picture in `assets/work/`. When a stylesheet or script changes,
bump its `?v=` query in the page that loads it.

## Local preview

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.
