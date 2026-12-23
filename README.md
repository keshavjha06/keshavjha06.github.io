<div align="center">
  <img alt="Logo" src="https://raw.githubusercontent.com/keshavjha06/keshavjha06.github.io/main/public/icons/icon-192.png" width="100" />
</div>
<h1 align="center">
  Personal Portfolio Website
</h1>
<p align="center">
  My personal portfolio, <a href="https://keshavjha06.github.io/" target="_blank">keshavjha06.github.io</a>, built with <a href="https://vite.dev/" target="_blank">Vite</a>, <a href="https://react.dev" target="_blank">React</a> and <a href="https://bun.sh" target="_blank">Bun</a>, prerendered to static HTML and hosted on <a href="https://pages.github.com/" target="_blank">GitHub Pages</a>
</p>

<div align="center">
  <img alt="Demo" src="https://raw.githubusercontent.com/keshavjha06/keshavjha06.github.io/main/src/images/demo.png" />
</div>

## 🛠 Installation & Set Up

This project uses [Bun](https://bun.sh) as its package manager and script runner.

1. Install Bun

   ```sh
   brew install oven-sh/bun/bun
   ```

2. Install dependencies

   ```sh
   bun install
   ```

3. Start the development server (http://localhost:5173)

   ```sh
   bun dev
   ```

Content lives in `content/` as markdown (`featured/`, `jobs/`, `projects/`) and is loaded at build time by `scripts/vite-plugin-content.js`.

## 🚀 Building and Running for Production (GitHub Pages)

1. Generate a static production build in `dist/` (every route is prerendered to HTML)

   ```sh
   bun run build
   bun run preview
   ```

2. Push to production (publishes `dist/` to the `gh-pages` branch)

   ```sh
   bun run deploy
   ```

## 🎨 Design

The site is styled as a test report: green when everything passes, red when something breaks. Colors are CSS variables in `src/styles/GlobalStyle.js`, with light and dark values.

| Color | Hex                                                                | Used for                         |
| ----- | ------------------------------------------------------------------ | -------------------------------- |
| Pass  | ![#0b6b43](https://placehold.co/15x15/0b6b43/0b6b43.png) `#0b6b43` | Hero, contact, matrix and links  |
| Fail  | ![#c4261d](https://placehold.co/15x15/c4261d/c4261d.png) `#c4261d` | Broken hero and the 404 page     |
| Ink   | ![#121a16](https://placehold.co/15x15/121a16/121a16.png) `#121a16` | Text                             |
| Panel | ![#eef2ef](https://placehold.co/15x15/eef2ef/eef2ef.png) `#eef2ef` | Experience section, matrix cells |

Fonts are [Archivo](https://fonts.google.com/specimen/Archivo) and [Spline Sans Mono](https://fonts.google.com/specimen/Spline+Sans+Mono), both under the SIL Open Font License.
