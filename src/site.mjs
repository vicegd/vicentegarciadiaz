// Clave de Web3Forms, el servicio que envía por correo los mensajes del
// formulario de contacto. Es pública: va en el HTML de la página.
export const formKey = '592736e9-cb4b-43c0-b7b9-9c65aaa45542';

export const langs = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'ast', name: 'Asturianu' },
];

// Menú. Cada página tiene su equivalente en los tres idiomas.
export const pages = [
  { id: 'about', en: ['/', 'About'], es: ['/es/acerca/', 'Sobre mí'], ast: ['/ast/', 'Sobre min'] },
  { id: 'research', en: ['/research/', 'Research'], es: ['/es/investigacion/', 'Investigación'], ast: ['/ast/investigacion/', 'Investigación'] },
  { id: 'teaching', en: ['/teaching/', 'Teaching'], es: ['/es/docencia/', 'Docencia'], ast: ['/ast/docencia/', 'Docencia'] },
  { id: 'contact', en: ['/contact/', 'Contact'], es: ['/es/contacto/', 'Contacto'], ast: ['/ast/contautu/', 'Contautu'] },
];

export const profiles = [
  { name: 'ORCID', url: 'https://orcid.org/0000-0003-2037-8548', id: 'orcid' },
  { name: 'Google Scholar', url: 'https://scholar.google.com/citations?user=RBNrJrkAAAAJ&hl=en', id: 'scholar' },
  { name: 'GitHub', url: 'https://github.com/vicegd', id: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vicegd/', id: 'linkedin' },
  { name: 'X', url: 'https://x.com/vicegd', id: 'x' },
];

export const texts = {
  en: {
    tagline: 'Full Professor, University of Oviedo',
    skip: 'Skip to content',
    menu: 'Main menu',
    language: 'Language',
    profiles: 'Academic and social profiles',
    map: 'Map of the Science Building in Oviedo',
    photos: ['School of Computer Engineering', 'Faculty of Sciences', 'Historic Building'],
    highlightsTitle: 'Quick links',
    highlights: [
      { title: 'Trustworthy Algorithms', desc: 'Research and outreach on trustworthy algorithms.', href: 'https://trustworthy-algorithms.com/' },
      { title: 'Algorithms Course', desc: 'Teaching hub, notes and Java implementations.', href: 'https://algorithmscourse.com/' },
      { title: 'Contact', desc: 'Science Building, room 196 · Send a message.', href: '/contact/', internal: true },
    ],
    form: {
      name: 'Your name', email: 'Your email', subject: 'Subject', message: 'Your message',
      send: 'Send', sending: 'Sending…',
      ok: 'Thank you. Your message has been sent.',
      error: 'Your message could not be sent. Please try again in a moment.',
      note: 'This form is delivered through',
    },
  },
  es: {
    tagline: 'Catedrático de Informática, Universidad de Oviedo',
    skip: 'Saltar al contenido',
    menu: 'Menú principal',
    language: 'Idioma',
    profiles: 'Perfiles académicos y redes',
    map: 'Mapa de la Facultad de Ciencias en Oviedo',
    photos: ['Escuela de Ingeniería Informática', 'Facultad de Ciencias', 'Edificio Histórico'],
    highlightsTitle: 'Accesos rápidos',
    highlights: [
      { title: 'Trustworthy Algorithms', desc: 'Investigación y divulgación sobre algoritmia confiable.', href: 'https://trustworthy-algorithms.com/' },
      { title: 'Algorithms Course', desc: 'Plataforma, apuntes e implementaciones de Algoritmia.', href: 'https://algorithmscourse.com/' },
      { title: 'Contacto', desc: 'Facultad de Ciencias, despacho 196 · Enviar mensaje.', href: '/es/contacto/', internal: true },
    ],
    form: {
      name: 'Tu nombre', email: 'Tu correo electrónico', subject: 'Asunto', message: 'Tu mensaje',
      send: 'Enviar', sending: 'Enviando…',
      ok: 'Gracias. El mensaje se ha enviado correctamente.',
      error: 'No se ha podido enviar el mensaje. Inténtalo de nuevo en un momento.',
      note: 'Este formulario se envía a través de',
    },
  },
  ast: {
    tagline: 'Catedráticu d’Informática, Universidá d’Uviéu',
    skip: 'Saltar al conteníu',
    menu: 'Menú principal',
    language: 'Llingua',
    profiles: 'Perfiles académicos y redes',
    map: 'Mapa de la Facultá de Ciencies n’Uviéu',
    photos: ['Escuela d’Inxeniería Informática', 'Facultá de Ciencies', 'Edificiu Históricu'],
    highlightsTitle: 'Accesos rápidos',
    highlights: [
      { title: 'Trustworthy Algorithms', desc: 'Investigación y divulgación sobre l’algoritmia confiable.', href: 'https://trustworthy-algorithms.com/' },
      { title: 'Algorithms Course', desc: 'Plataforma, apuntes ya implementaciones d’Algoritmia.', href: 'https://algorithmscourse.com/' },
      { title: 'Contautu', desc: 'Facultá de Ciencies, despachu 196 · Unviar mensaxe.', href: '/ast/contautu/', internal: true },
    ],
    form: {
      name: 'El to nome', email: 'El to corréu electrónicu', subject: 'Asuntu', message: 'El to mensaxe',
      send: 'Unviar', sending: 'Unviando…',
      ok: 'Gracies. El mensaxe unvióse correutamente.',
      error: 'Nun se pudo unviar el mensaxe. Vuelvi intentalo nun momentu.',
      note: 'Esti formulariu únviase per aciu de',
    },
  },
};

// Datos estructurados (schema.org) para que los buscadores relacionen la web
// con los perfiles académicos. Van en las tres versiones de "Sobre mí".
const jobTitle = {
  en: 'Full Professor of Computer Science',
  es: 'Catedrático de Lenguajes y Sistemas Informáticos',
  ast: 'Catedráticu de Llinguaxes y Sistemes Informáticos',
};
const knowsAbout = {
  en: ['Trustworthy algorithms', 'Design and analysis of algorithms', 'Artificial intelligence', 'Internet of Things'],
  es: ['Algoritmia confiable', 'Diseño y análisis de algoritmos', 'Inteligencia artificial', 'Internet de las Cosas'],
  ast: ['Algoritmia confiable', 'Diseñu y analís d’algoritmos', 'Intelixencia artificial', 'Internet de les Coses'],
};

export const profileData = (lang, abs) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: abs(pages[0][lang][0]),
  inLanguage: lang,
  mainEntity: {
    '@type': 'Person',
    '@id': abs('/#vicente'),
    name: 'Vicente García Díaz',
    alternateName: 'Vicente García-Díaz',
    url: abs('/'),
    image: abs('/img/vicente.webp'),
    jobTitle: jobTitle[lang],
    worksFor: {
      '@type': 'CollegeOrUniversity',
      name: { en: 'University of Oviedo', es: 'Universidad de Oviedo', ast: 'Universidá d’Uviéu' }[lang],
      url: 'https://www.uniovi.es/',
    },
    knowsAbout: knowsAbout[lang],
    identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0000-0003-2037-8548' },
    sameAs: [
      'https://orcid.org/0000-0003-2037-8548',
      'https://scholar.google.com/citations?user=RBNrJrkAAAAJ',
      'https://www.scopus.com/authid/detail.uri?authorId=26421130900',
      'https://dblp.uni-trier.de/pers/g/Garc=iacute=a=D=iacute=az:Vicente.html',
      'https://www.linkedin.com/in/vicegd/',
      'https://github.com/vicegd',
      'https://x.com/vicegd',
    ],
  },
});

// Antepone la ruta base a una dirección interna.
export const url = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
