import { defineConfig } from 'astro/config';

// BASE_PATH lo rellena el despliegue: "/vicentegarciadiaz.com" mientras la web
// está en github.io y vacío en cuanto tenga su dominio propio.
export default defineConfig({
  site: 'https://vicentegarciadiaz.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
