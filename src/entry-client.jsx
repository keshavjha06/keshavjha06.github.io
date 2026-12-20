import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App, { routeFor } from './App';

const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

const container = document.getElementById('app');

document.head.querySelectorAll('[data-prerender]').forEach(el => el.remove());

// A host may serve another page's HTML (e.g. an index.html fallback); don't hydrate that.
if (container.dataset.route === routeFor(location.pathname)) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
