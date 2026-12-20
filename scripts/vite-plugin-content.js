// Replaces Gatsby's GraphQL data layer: reads the markdown in /content at build
// time and exposes it as the virtual module `virtual:content`.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeStringify from 'rehype-stringify';

const VIRTUAL_ID = 'virtual:content';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeExternalLinks, { target: '_blank', rel: ['nofollow', 'noopener', 'noreferrer'] })
  .use(rehypeStringify);

const listMarkdown = dir => {
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return listMarkdown(full);
    }
    return entry.name.endsWith('.md') ? [full] : [];
  });
};

// Frontmatter dates are either ISO dates or plain ordering numbers ('1', '2').
const byDate = (a, b) =>
  String(a.frontmatter.date).localeCompare(String(b.frontmatter.date), undefined, {
    numeric: true,
  });

export default function content({ dir = 'content' } = {}) {
  let root;

  const load = (collection, imports) =>
    listMarkdown(path.join(root, dir, collection)).map(file => {
      const { data, content: body } = matter(fs.readFileSync(file, 'utf8'));
      const frontmatter = { ...data };
      if (frontmatter.date instanceof Date) {
        frontmatter.date = frontmatter.date.toISOString().slice(0, 10);
      }
      if (frontmatter.cover) {
        // Responsive AVIF/WebP versions; rendered by src/components/picture.jsx.
        const cover = path.resolve(path.dirname(file), frontmatter.cover);
        const name = `__cover${imports.length}`;
        imports.push(
          `import ${name} from ${JSON.stringify(`${cover}?w=400;700;1050&format=avif;webp&as=picture`)};`,
        );
        frontmatter.cover = { __import: name };
      }
      return { frontmatter, html: String(processor.processSync(body)) };
    });

  return {
    name: 'content',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    load(id) {
      if (id !== RESOLVED_ID) {
        return null;
      }
      const contentDir = path.join(root, dir);
      listMarkdown(contentDir).forEach(file => this.addWatchFile(file));

      const imports = [];
      const data = {
        featured: load('featured', imports).sort(byDate),
        jobs: load('jobs', imports).sort(byDate).reverse(),
        projects: load('projects', imports).sort(byDate).reverse(),
      };
      const json = JSON.stringify(data, null, 2).replace(
        /\{\s*"__import":\s*"(__cover\d+)"\s*\}/g,
        '$1',
      );
      return `${imports.join('\n')}\nexport const { featured, jobs, projects } = ${json};\n`;
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(path.join(root, dir)) && file.endsWith('.md')) {
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
        return [];
      }
      return undefined;
    },
  };
}
