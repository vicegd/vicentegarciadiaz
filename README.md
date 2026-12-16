# vicentegarciadiaz.com

Web personal de Vicente García Díaz, catedrático de la Universidad de Oviedo, en inglés, español y asturiano.

**[vicentegarciadiaz.com](https://vicentegarciadiaz.com)**

## Editar el contenido

Cada página tiene un archivo por idioma, dentro de `src/pages/`:

| | Inglés | Español | Asturiano |
| --- | --- | --- | --- |
| Sobre mí | `index.astro` | `es/acerca.astro` | `ast/index.astro` |
| Investigación | `research.md` | `es/investigacion.md` | `ast/investigacion.md` |
| Docencia | `teaching.md` | `es/docencia.md` | `ast/docencia.md` |
| Contacto | `contact.astro` | `es/contacto.astro` | `ast/contautu.astro` |

El menú y los textos del formulario están en `src/site.mjs`; el diseño, en `src/styles/site.css`; las imágenes, en `public/img/`.

## Publicar

Cada `push` a `main` publica la web en GitHub Pages. Para verla antes en local:

```bash
npm install
npm run dev
```

Hecha con [Astro](https://astro.build). El formulario de contacto usa [Web3Forms](https://web3forms.com).

© Vicente García Díaz. Todos los derechos reservados ([detalles](LICENSE)).
