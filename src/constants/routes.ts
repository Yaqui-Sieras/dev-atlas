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
