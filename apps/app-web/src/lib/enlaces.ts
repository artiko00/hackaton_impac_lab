/**
 * enlaces.ts — los enlaces que salen de app-web hacia otro sitio.
 *
 * Hoy hay uno solo: la app de acompañamiento continuo (app-gecko), que es la
 * que sí pide correo y sostiene la relación después del día del diagnóstico.
 * app-web no pide nada y no va a pedir nada: por eso el acompañamiento vive
 * en otro sitio y esto es un enlace, no una pantalla más.
 *
 * CERO PII: por esta URL viaja SOLO la condición, que es una de dos palabras
 * ("diabetes" o "hipertension") y no identifica a nadie. Nada más se agrega
 * acá, nunca — ni progreso, ni identificador de sesión, ni referer con datos.
 */

import type { Condicion } from './condiciones';

/** Puerto de desarrollo de app-gecko. app-web ocupa el 4321. */
const APP_GECKO_LOCAL = 'http://localhost:4322';

/**
 * Base de la app de acompañamiento. Se configura con PUBLIC_URL_APP_GECKO
 * (ver .env.example). Es PUBLIC_ a propósito: es una URL pública que se
 * imprime en el HTML, no un secreto.
 */
export const URL_APP_GECKO: string = leerBase();

function leerBase(): string {
  const configurada = import.meta.env.PUBLIC_URL_APP_GECKO;
  if (typeof configurada === 'string' && configurada.trim().length > 0) {
    return configurada.trim();
  }
  return APP_GECKO_LOCAL;
}

/**
 * Enlace a la app de acompañamiento con la condición como query param `c`.
 * Si PUBLIC_URL_APP_GECKO estuviera mal escrita, `new URL` revienta en el
 * build — antes que dejar un botón roto en la demo.
 */
export function enlaceAppGecko(condicion: Condicion): string {
  const url = new URL(URL_APP_GECKO);
  url.searchParams.set('c', condicion);
  return url.toString();
}
