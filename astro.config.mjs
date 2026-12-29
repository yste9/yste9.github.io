import { defineConfig } from 'astro/config';

// Site 100 % statique, compatible GitHub Pages (dépôt « yste9.github.io » : racine du domaine, pas de « base »).
// Adresse publique du site (GitHub Pages, dépôt « yste9.github.io »).
export default defineConfig({
  site: 'https://yste9.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  server: { port: 4321, host: true },
});
