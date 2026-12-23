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
