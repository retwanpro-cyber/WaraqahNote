import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8'));

// Vite adds `crossorigin` to the built <script>/<link> tags; it is not needed for
// file:// loading inside Electron and can break it when web security is on.
const stripCrossorigin = () => ({
  name: 'strip-crossorigin',
  transformIndexHtml: (html: string) => html.replace(/ crossorigin/g, ''),
});

export default defineConfig({
  plugins: [react(), tailwindcss(), stripCrossorigin()],
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  server: { port: 3000 },
});
