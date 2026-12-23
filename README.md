# Portfolio of Ramya Rajendran

An interactive, desktop-style portfolio: boot screen, draggable windows, a launcher rail,
desktop widgets, a Ctrl/⌘ K command palette, a working terminal and a phone home screen.

Built with React, Vite and GSAP (Draggable, `useGSAP`). The wallpaper is an interactive
dot field drawn on a canvas.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit content

**From the site (Admin):** click the pen icon at the top right (or Ctrl K → Open Admin).
Unlock it with a GitHub fine-grained token that has access to this repository only, with
*Contents: Read and write*. Admin can add, edit, reorder and delete projects; add, rename,
hide and reorder menu apps (and write your own apps); change the theme colours; edit the
profile, contact, numbers, skills, experience and education; and replace the resume PDF.
`Save to live site` commits `src/data/content.json`, and the site rebuilds in about a minute.
The token stays in the browser and is only sent to api.github.com.

**By hand:** all text lives in `src/data/content.json`. The project drawings and the code card
are in `src/data/content.js`. Apps are in `src/apps/`, the OS shell (windows, rail, widgets,
palette, tour) in `src/os/`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repository settings, Pages → Source must be
"GitHub Actions".
