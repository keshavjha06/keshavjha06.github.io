import { Routes, Route } from 'react-router';
import IndexPage from '@pages/index';
import ArchivePage from '@pages/archive';
import NotFoundPage from '@pages/404';

export const paths = ['/', '/archive'];

// The page prerendered for a URL; anything unknown gets the 404 page.
export const routeFor = pathname => {
  const path = pathname.replace(/(.)\/$/, '$1');
  return paths.includes(path) ? path : '/404';
};

const App = () => (
  <Routes>
    <Route path="/" element={<IndexPage />} />
    <Route path="/archive" element={<ArchivePage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
