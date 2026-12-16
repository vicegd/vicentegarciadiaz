// Menú y textos comunes. Cada página tiene su equivalente en el otro idioma.
export const pages = [
  { id: 'about', en: ['/', 'About'], es: ['/es/acerca/', 'Sobre mí'] },
  { id: 'research', en: ['/research/', 'Research'], es: ['/es/investigacion/', 'Investigación'] },
  { id: 'teaching', en: ['/teaching/', 'Teaching'], es: ['/es/docencia/', 'Docencia'] },
  { id: 'contact', en: ['/contact/', 'Contact'], es: ['/es/contacto/', 'Contacto'] },
];

export const texts = {
  en: {
    tagline: 'Full Professor, University of Oviedo',
    skip: 'Skip to content',
    menu: 'Main menu',
    other: 'Español',
  },
  es: {
    tagline: 'Catedrático de Informática, Universidad de Oviedo',
    skip: 'Saltar al contenido',
    menu: 'Menú principal',
    other: 'English',
  },
};

// Antepone la ruta base a una dirección interna.
export const url = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
