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

export const texts = {
  en: {
    tagline: 'Full Professor, University of Oviedo',
    skip: 'Skip to content',
    menu: 'Main menu',
    language: 'Language',
    map: 'Map of the Science Building in Oviedo',
    photos: ['School of Computer Engineering', 'Faculty of Sciences', 'Historic Building'],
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
    map: 'Mapa de la Facultad de Ciencias en Oviedo',
    photos: ['Escuela de Ingeniería Informática', 'Facultad de Ciencias', 'Edificio Histórico'],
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
    map: 'Mapa de la Facultá de Ciencies n’Uviéu',
    photos: ['Escuela d’Inxeniería Informática', 'Facultá de Ciencies', 'Edificiu Históricu'],
    form: {
      name: 'El to nome', email: 'El to corréu electrónicu', subject: 'Asuntu', message: 'El to mensaxe',
      send: 'Unviar', sending: 'Unviando…',
      ok: 'Gracies. El mensaxe unvióse correutamente.',
      error: 'Nun se pudo unviar el mensaxe. Vuelvi intentalo nun momentu.',
      note: 'Esti formulariu únviase per aciu de',
    },
  },
};

// Antepone la ruta base a una dirección interna.
export const url = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
