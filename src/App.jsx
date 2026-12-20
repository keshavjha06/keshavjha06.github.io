import { Routes, Route } from 'react-router';
import IndexPage from '@pages/index';
import ArchivePage from '@pages/archive';
import NotFoundPage from '@pages/404';

const App = () => (
  <Routes>
    <Route path="/" element={<IndexPage />} />
    <Route path="/archive" element={<ArchivePage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
