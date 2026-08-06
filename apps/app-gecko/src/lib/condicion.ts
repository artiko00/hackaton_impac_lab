/**
 * condicion.ts — la condición con la que la persona llega desde app-web.
 *
 * Llega por la URL (`?c=diabetes`) y sirve para UNA cosa: darle contexto al
 * saludo. No es un diagnóstico que emitamos nosotros ni un dato que valide
 * nada: es la palabra que la propia persona eligió en la primera web.
 *
 * Es un espejo reducido de apps/app-web/src/lib/condiciones.ts. No se importa
 * de allá porque son dos apps con sus propias dependencias, y acá solo hacen
 * falta la guarda de tipo y las etiquetas. Si en app-web se activa una tercera
 * condición, hay que agregarla también acá.
 *
 * CERO PII: "diabetes" e "hipertension" son dos palabras, no un dato personal.
 */

export type Condicion = 'diabetes' | 'hipertension';

/** Guarda de tipo. Úsala para validar el parámetro de URL o sessionStorage. */
export function esCondicion(valor: unknown): valor is Condicion {
  return valor === 'diabetes' || valor === 'hipertension';
}

/** Nombre como se lo dice la enfermera, en minúsculas: va dentro de una frase. */
export const ETIQUETA_CONDICION: Record<Condicion, string> = {
  diabetes: 'diabetes tipo 2',
  hipertension: 'presión alta',
};

/** Nombre clínico legible. Para el perfil y los títulos. */
export const ETIQUETA_CLINICA: Record<Condicion, string> = {
  diabetes: 'Diabetes mellitus tipo 2',
  hipertension: 'Hipertensión arterial',
};

/** Nombre del parámetro de URL con el que app-web nos manda a la persona. */
export const PARAMETRO_CONDICION = 'c';

/**
 * Lee la condición de una URL. Si no viene, viene mal escrita o viene una que
 * todavía no servimos, devuelve null y la pantalla funciona igual sin contexto.
 */
export function condicionDeUrl(url: URL | Location): Condicion | null {
  const valor = new URLSearchParams(url.search).get(PARAMETRO_CONDICION);
  return esCondicion(valor) ? valor : null;
}
