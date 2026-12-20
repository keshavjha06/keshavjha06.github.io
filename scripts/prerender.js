// Renders every route to static HTML in dist/ so GitHub Pages serves real
// markup (for SEO and first paint), then writes sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.NODE_ENV ??= 'production';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, routes } = await import(path.join(ssrDir, 'entry-server.js'));
const { siteMetadata } = await import(path.join(root, 'src/config.js'));
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Preload the fonts used above the fold so text renders in them sooner.
const PRELOAD_FONTS = ['Calibre-Regular', 'Calibre-Semibold', 'SFMono-Regular'];
const assets = fs.readdirSync(path.join(dist, 'assets'));
const fontPreloads = PRELOAD_FONTS.map(name => {
  const file = assets.find(f => f.startsWith(`${name}-`) && f.endsWith('.woff2'));
  if (!file) {
    throw new Error(`No built font found for ${name}`);
  }
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`;
}).join('\n');

const outFile = route => {
  if (route === '/') {
    return 'index.html';
  }
  if (route === '/404') {
    return '404.html'; // GitHub Pages serves this for unknown paths
  }
  return path.join(route.slice(1), 'index.html');
};

for (const route of routes) {
  const { html, head } = render(route);
  const page = template
    .replace('<!--app-head-->', `${fontPreloads}\n${head}`)
    .replace('<!--app-html-->', html);

  const file = path.join(dist, outFile(route));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  console.log(`prerendered ${route} -> ${path.relative(root, file)}`);
}

const urls = routes
  .filter(route => route !== '/404')
  .map(route => `  <url><loc>${siteMetadata.siteUrl}${route}</loc></url>`)
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

fs.rmSync(ssrDir, { recursive: true, force: true });
