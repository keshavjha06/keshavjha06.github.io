import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';

const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

const container = document.getElementById('app');

if (container.hasChildNodes()) {
  // React 19 re-adds <title>/<meta> on hydration; drop the prerendered copies.
  document.head.querySelectorAll('[data-prerender]').forEach(el => el.remove());
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
