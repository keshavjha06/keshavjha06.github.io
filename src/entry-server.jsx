import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { ServerStyleSheet } from 'styled-components';
import App, { paths } from './App';

export const routes = [...paths, '/404'];

// React 19 puts <title>/<meta>/<link> at the start of the output; move them to <head>.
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
