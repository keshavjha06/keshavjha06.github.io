import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App, { routeFor } from './App';

const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

const container = document.getElementById('app');

// React re-adds <title>/<meta> itself; drop the prerendered copies.
document.head.querySelectorAll('[data-prerender]').forEach(el => el.remove());

// Hydrate only HTML prerendered for this URL. A host may serve another page's
// HTML (e.g. a fallback to index.html), which would not match.
if (container.dataset.route === routeFor(location.pathname)) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
