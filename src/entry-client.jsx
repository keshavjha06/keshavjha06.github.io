import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';

const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

const container = document.getElementById('app');

// Production pages are prerendered (see scripts/prerender.js); the dev server is not.
if (container.hasChildNodes()) {
  // React 19 re-creates the page's <title>/<meta> tags in <head> on hydration;
  // remove the prerendered copies so they aren't duplicated.
  document.head.querySelectorAll('[data-prerender]').forEach(el => el.remove());
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
