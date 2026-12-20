import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { imagetools } from 'vite-imagetools';
import content from './scripts/vite-plugin-content.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = dir => path.resolve(__dirname, 'src', dir);

export default defineConfig({
  plugins: [
    react({ plugins: [['@swc/plugin-styled-components', { displayName: true, ssr: true }]] }),
    imagetools(),
    content(),
  ],
  resolve: {
    alias: {
      '@components': src('components'),
      '@config': src('config.js'),
      '@fonts': src('fonts'),
      '@hooks': src('hooks'),
      '@images': src('images'),
      '@pages': src('pages'),
      '@styles': src('styles'),
      '@utils': src('utils'),
    },
  },
  ssr: {
    // Bundle these so the prerender step doesn't depend on their CJS/ESM interop.
    noExternal: ['styled-components'],
  },
});
