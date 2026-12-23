# RamyaOS — portfolio of Ramya Rajendran

An interactive, desktop-style portfolio: boot screen, draggable windows, a launcher rail,
desktop widgets, a Ctrl/⌘ K command palette, a working terminal and a phone home screen.

Built with React, Vite and GSAP (Draggable, `useGSAP`). The wallpaper is an interactive
kolam — Tamil Nadu's dot-grid line art — drawn on a canvas.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit content

All text (roles, projects, skills, contact) lives in `src/data/content.js`.
Apps are in `src/apps/`, the OS shell (windows, rail, widgets, palette, tour) in `src/os/`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repository settings, Pages → Source must be
"GitHub Actions".
