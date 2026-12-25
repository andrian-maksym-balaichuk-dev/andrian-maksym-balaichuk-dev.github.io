![Andrian Balaichuk — engineering portfolio](cover.svg)

**[Explore the live portfolio →](https://andrian-maksym-balaichuk-dev.github.io/)**

Andrian-Maksym Balaichuk · Senior C++ Software Engineer

A static React site with an interactive 3D route graph. The résumé lives in one data file and the visualization loads on demand. The site uses React 18, Vite 6, Tailwind CSS 3 and three.js.

[Run locally](#run) · [Project layout](#layout) · [Design decisions](#design-decisions) · [Deployment](#deploy)

## Run

Node 20, the version CI uses.

```bash
npm ci
npm run dev                          # http://localhost:5173
npm run build && npm run preview     # check the production build
npm test                             # route search used by the 3D graph
```

## Layout

| Path | Contents |
|---|---|
| `src/data/resume.js` | All résumé content. Edit this to update the site. |
| `src/components/sections/` | One component per page section |
| `src/components/ui/` | Shared pieces: `Section`, `Icon`, `Tag`, `Code`, `RouteGraph`, `TerminalDemo` |
| `src/index.css` | Design tokens and the few custom styles |
| `public/` | Photo, favicon, CV |

## Design decisions

- **Content is separate from layout.** Copy changes do not touch components.
- **No router.** One page with anchor links, so GitHub Pages needs no fallback.
- **Named icon imports.** New icons are added in `Icon.jsx`, which keeps the bundle small.
- **three.js loads on demand,** only on desktop screens that allow motion.
- **Reduced motion is respected.** Reveal effects and smooth scrolling switch off.

## Deploy

A push to `main` builds and publishes to GitHub Pages ([workflow](.github/workflows/deploy.yml)).
Pull requests build only.

## License

All rights reserved. The code is open for reference; the text, photo and CV belong to the author. See [LICENSE](LICENSE).

## Agent skills

This repository uses [cpp-skills](https://github.com/andrian-maksym-balaichuk-dev/cpp-skills). Coding agents follow the rule in [CLAUDE.md](CLAUDE.md).
