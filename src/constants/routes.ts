// src/constants/routest.ts

/**
 * Base URL limpia que garantiza siempre una barra final ('/').
 */
export const BASE_URL = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/**
 * Helper opcional para construir rutas internas sin preocuparte por barras dobles.
 * @param path Ruta relativa, ej: "lenguajes/html/" o "/lenguajes/html/"
 */
export function buildUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${BASE_URL}${cleanPath}`;
}

/**
 * Diccionario de secciones base del proyecto.
 * Si mañana cambia la carpeta física, solo actualizas este diccionario.
 */
export const ROUTES = {
  HOME: buildUrl("/"),
  LANGUAGES: buildUrl("lenguajes/"),
  ABOUT: buildUrl("acerca/"),
  CONTACT: buildUrl("contacto/"),
} as const;

/**
 * Helper tipado para generar la URL de un lenguaje o lección específica.
 * @param lang Identificador del lenguaje (ej: 'html', 'css')
 * @param slug Opcional: slug de la lección (ej: 'introduccion')
 */
export function getLanguageUrl(lang: string, slug?: string): string {
  const langPath = `${ROUTES.LANGUAGES}${lang}/`;
  return slug ? `${langPath}${slug}/` : langPath;
}

export interface NavItem {
  title: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { title: "Inicio", href: ROUTES.HOME },
  { title: "Lenguajes", href: ROUTES.LANGUAGES },
  { title: "Acerca de", href: ROUTES.ABOUT },
  { title: "Contacto", href: ROUTES.CONTACT },
] as const;
