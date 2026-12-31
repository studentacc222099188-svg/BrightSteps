import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const page = (name) =>
  fileURLToPath(new URL(name, import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: page('./index.html'),
        auth: page('./auth.html'),
        children: page('./children.html'),
        dashboard: page('./dashboard.html'),
        games: page('./games.html'),
        kidsHome: page('./kids-home.html')
      }
    }
  }
});