# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Bun is the package manager and script runner (`packageManager: bun@1.5.0`).

- `bun install`: install dependencies
- `bun dev`: Vite dev server at http://localhost:5173
- `bun run build`: client build, then SSR build, then prerender (see below)
- `bun run preview`: serve the built `dist/`
- `bun run lint`: ESLint (flat config, `eslint.config.js`)
- `bun run format`: Prettier (`@upstatement/prettier-config`)
- `bun run deploy`: build, then publish `dist/` to the `gh-pages` branch

There is no test suite. A Husky pre-commit hook runs `lint-staged`, which runs Prettier on staged files and `eslint --fix` on staged JS/JSX.

## Architecture

This is a personal portfolio site built with React 19, Vite (SWC), styled-components and react-router. It is hosted on GitHub Pages as static HTML, with every route prerendered.

### Build / prerender pipeline

`bun run build` runs three steps in order:

1. `vite build`: client bundle into `dist/`, using `index.html` → `src/entry-client.jsx`.
2. `vite build --ssr src/entry-server.jsx --outDir dist-ssr`: server bundle. `entry-server.jsx` exports `render(url)` and `routes`.
3. `scripts/prerender.js` renders each route to HTML and writes it into `dist/`:
   - it fills the `<!--app-head-->` and `<!--app-html-->` placeholders in `dist/index.html`
   - it adds `<link rel="preload">` tags for the fonts it uses
   - `/404` goes to `404.html`, which GitHub Pages serves for unknown paths
   - it writes `sitemap.xml` and deletes `dist-ssr/`

Things that depend on each other:

- **Routes** are defined in `src/App.jsx` (`paths`). Adding a page means adding it to `paths` and to `<Routes>`; prerendering and the sitemap pick it up from there.
- **Head tags**: `src/components/head.jsx` renders `<title>`, `<meta>` and `<link>` tags inline, and React 19 hoists them to the start of the SSR output. `entry-server.jsx` moves them into `<head>` and marks them `data-prerender`. `entry-client.jsx` removes those tags before it hydrates.
- **Hydration**: the prerendered container carries `data-route`. The client hydrates only when that value matches `routeFor(location.pathname)`. Otherwise it does a fresh client render, which covers hosts that serve a fallback page.
- **styled-components SSR**: styles are collected with `ServerStyleSheet`. The SWC plugin runs with `ssr: true`, and `styled-components` is listed in `ssr.noExternal` in `vite.config.js`.
- Code that runs during render must be SSR-safe. Guard `window` and `document` access, or put it in effects.

### Content

Markdown in `content/` (`featured/`, `jobs/`, `projects/`) is loaded at build time by a custom Vite plugin, `scripts/vite-plugin-content.js`. Components import it as a virtual module:

```js
import { featured, jobs, projects } from 'virtual:content';
```

Each entry is `{ frontmatter, html }`. The markdown is converted with remark/rehype (GFM), and external links get `target="_blank"`.

- **Sorting** is by the `date` frontmatter field, compared as strings with numeric collation. `featured` is ascending. `jobs` and `projects` are descending. `date` can be an ISO date or a plain ordering number.
- **`cover`** frontmatter is a path relative to the markdown file. It is turned into a `vite-imagetools` import (`?w=400;700;1050&format=avif;webp&as=picture`) and rendered with `src/components/picture.jsx`.
- **`showInProjects: false`** hides a project from the home-page projects list. It still appears on `/archive`.
- In dev, editing a `.md` file invalidates the virtual module and triggers a full reload.

### Conventions

- Import aliases (`@components`, `@config`, `@images`, `@pages`, `@styles`) are defined in both `vite.config.js` and `jsconfig.json`. Keep the two in sync.
- Site metadata, social links, nav links and the skills coverage matrix live in `src/config.js`.
- Design tokens (colors with light/dark values, fonts, spacing) are CSS variables in `src/styles/GlobalStyle.js`. There is no styled-components theme. Each component defines its own styles.
- Fonts come from `@fontsource-variable/*`. `scripts/prerender.js` preloads them by file name, so update it when changing fonts.
- Job `url` frontmatter is optional; without it, the "Visit" link is left out.
- ESLint enforces `no-unused-vars` and `react-hooks/rules-of-hooks`. `react/prop-types` is off.
