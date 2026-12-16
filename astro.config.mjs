import { defineConfig } from 'astro/config';

// BASE_PATH lo rellena el despliegue: vacío con el dominio propio, o el nombre
// del repositorio si la web se sirve desde github.io.
export default defineConfig({
  site: 'https://vicentegarciadiaz.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
