# Yousef Tamer | Portfolio

Dark, calm front-end developer portfolio. Live at https://yosef-tamer206.github.io/portfolio-3d/

## Structure

```
index.html          markup and section content
css/style.css       all styles
js/app.js           project cards, email copy, footer clock
js/hero-wipe.js     hero portrait hover/tap wipe (Spider-Man mask reveal)
js/img-resolver.js  swaps image names for the embedded data-URI bundles
js/images1-16.js    generated bundles of base64 images (one per group)
```

## How the images work

Images are embedded as base64 data URIs inside `js/images1-16.js`, which fill a
`window.PIMG` map at load. `js/img-resolver.js` then rewrites every `<img src>`
that names a key in that map, so the markup can keep plain filenames like
`hero-tower.jpg`. GitHub's web upload flow rejects binary files, so the images
ship as JS bundles instead of real files.

## Sections

- Hero: headline, quick links, portrait that wipes to a masked version on hover (tap on touch)
- About / stack / facts bento
- Selected work: Mudabbir, Mal3abak (prototype), EliteHomes, NutriPlan, GameArena, What's For Dinner, Kanban Task Manager (prototype)
- Events: Instant Software Solutions tech day (Dec 2025), EELU Coexistence Week at the Police Academy (May 2026), Egypt Forum 2026 (Oct 2026)
- Contact: mailto and copy-email buttons, GitHub and LinkedIn

## Tech

Plain HTML, CSS and JavaScript. No frameworks, no build step.
