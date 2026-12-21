<div align="center">
  <img alt="Logo" src="https://raw.githubusercontent.com/keshavjha06/keshavjha06.github.io/main/src/images/logo.png" width="100" />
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

## 🎨 Color Reference

| Color          | Hex                                                                |
| -------------- | ------------------------------------------------------------------ |
| Navy           | ![#0a192f](https://placehold.co/15x15/0a192f/0a192f.png) `#0a192f` |
| Light Navy     | ![#172a45](https://placehold.co/15x15/172a45/172a45.png) `#172a45` |
| Lightest Navy  | ![#303C55](https://placehold.co/15x15/303C55/303C55.png) `#303C55` |
| Slate          | ![#8892b0](https://placehold.co/15x15/8892b0/8892b0.png) `#8892b0` |
| Light Slate    | ![#a8b2d1](https://placehold.co/15x15/a8b2d1/a8b2d1.png) `#a8b2d1` |
| Lightest Slate | ![#ccd6f6](https://placehold.co/15x15/ccd6f6/ccd6f6.png) `#ccd6f6` |
| White          | ![#e6f1ff](https://placehold.co/15x15/e6f1ff/e6f1ff.png) `#e6f1ff` |
| Green          | ![#64ffda](https://placehold.co/15x15/64ffda/64ffda.png) `#64ffda` |

## 🙏 Credits

The design is based on [v4](https://github.com/bchiang7/v4) by Brittany Chiang. This version has been rebuilt on Vite, React and Bun, with prerendered pages and performance improvements.
