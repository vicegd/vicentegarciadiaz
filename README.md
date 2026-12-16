# vicentegarciadiaz.com

Web personal de Vicente García Díaz, en inglés, español y asturiano. Hecha con [Astro](https://astro.build) y publicada en GitHub Pages: cada `push` a `main` la despliega.

## Dónde está cada cosa

| Página | Inglés | Español | Asturiano |
| --- | --- | --- | --- |
| Sobre mí | `src/pages/index.astro` | `src/pages/es/acerca.astro` | `src/pages/ast/index.astro` |
| Investigación | `src/pages/research.md` | `src/pages/es/investigacion.md` | `src/pages/ast/investigacion.md` |
| Docencia | `src/pages/teaching.md` | `src/pages/es/docencia.md` | `src/pages/ast/docencia.md` |
| Contacto | `src/pages/contact.astro` | `src/pages/es/contacto.astro` | `src/pages/ast/contautu.astro` |

- Menú y textos comunes: `src/site.mjs`
- Formulario de contacto: usa [Web3Forms](https://web3forms.com); su clave pública va en `formKey`, en `src/site.mjs`. Sin clave, el formulario no aparece
- Diseño: `src/styles/site.css`
- Imágenes: `public/img/`

## Verla en local

```bash
npm install
npm run dev
```
