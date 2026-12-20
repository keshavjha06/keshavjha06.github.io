import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { ServerStyleSheet } from 'styled-components';
import App from './App';

export const routes = ['/', '/archive', '/404'];

// React 19 emits hoistable tags (<title>, <meta>, <link>) at the very start of
// the output; split them off so they can go into the document <head>. They are
// marked so the client can drop them once React renders its own copies.
const HOISTED = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)+/;

export function render(url) {
  const sheet = new ServerStyleSheet();

  try {
    const output = renderToString(
      sheet.collectStyles(
        <StaticRouter location={url}>
          <App />
        </StaticRouter>,
      ),
    );
    const hoisted = output.match(HOISTED)?.[0] ?? '';
    const head = hoisted.replace(/<(title|meta|link)\b/g, '<$1 data-prerender');

    return {
      html: output.slice(hoisted.length),
      head: [head, sheet.getStyleTags()].join('\n'),
    };
  } finally {
    sheet.seal();
  }
}
