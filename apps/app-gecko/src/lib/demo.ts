/**
 * demo.ts — el registro simulado: correo de ejemplo, código fijo y la memoria
 * de sesión que sostiene los tres pasos.
 *
 * ⚠️ ESTO ES UN MOCK COMPLETO. No hay servidor, no se envía ningún correo, no
 * hay autenticación detrás. El código es el mismo siempre y está escrito en la
 * pantalla. Sigue el mismo criterio que apps/app-web/src/lib/guionSimulado.ts:
 * lo simulado se DECLARA a la vista y nunca se hace pasar por real.
 *
 * REGLA DURA — CERO PII. Un correo es dato personal bajo la Ley 19.628, así
 * que acá:
 *   1. El campo viene precargado con un correo sintético y la pantalla pide
 *      explícitamente que nadie escriba su correo real.
 *   2. Lo que la persona escriba vive SOLO en sessionStorage, que muere al
 *      cerrar la pestaña. Ni localStorage, ni cookies, ni servidor, ni logs.
 *   3. No hay endpoint: el correo no sale nunca del navegador. No puede
 *      terminar en un log porque no hay nada que loguee.
 */

import type { Condicion } from './condicion';
import { esCondicion } from './condicion';

/** Correo sintético con el que viene precargado el campo. Dominio de ejemplo. */
export const CORREO_DEMO = 'paciente.demo@ejemplo.cl';

/**
 * El código de la demo. Fijo, siempre el mismo, y escrito en pantalla al lado
 * del campo. Que sea 123456 es a propósito: nadie lo confunde con un código de
 * verdad ni por un segundo.
 */
export const CODIGO_DEMO = '123456';

/** Claves exactas en sessionStorage. No inventar otras. */
export const CLAVES = {
  correo: 'gk.correo',
  condicion: 'gk.condicion',
} as const;

/** ¿Estamos en el navegador y hay sessionStorage disponible? */
function almacen(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    return window.sessionStorage;
  } catch {
    // Modo privado o storage bloqueado: el flujo sigue con los valores de ejemplo.
    return null;
  }
}

function escribir(clave: string, valor: string): void {
  try {
    almacen()?.setItem(clave, valor);
  } catch {
    /* sin memoria, sin drama */
  }
}

/* -------------------------------------------------------------------------
   Correo — lo único sensible que toca esta app
   ---------------------------------------------------------------------- */

/**
 * Guarda el correo del paso 1. sessionStorage y nada más.
 * No se normaliza ni se transforma: se guarda tal cual para poder mostrarlo
 * de vuelta y que la persona vea exactamente qué está en memoria.
 */
export function guardarCorreo(correo: string): void {
  escribir(CLAVES.correo, correo);
}

/** El correo en memoria. Si no hay, cae al de ejemplo: el flujo nunca se pega. */
export function leerCorreo(): string {
  return almacen()?.getItem(CLAVES.correo) || CORREO_DEMO;
}

/* -------------------------------------------------------------------------
   Condición — la palabra que viene en la URL desde app-web
   ---------------------------------------------------------------------- */

export function guardarCondicion(condicion: Condicion): void {
  escribir(CLAVES.condicion, condicion);
}

export function leerCondicion(): Condicion | null {
  const valor = almacen()?.getItem(CLAVES.condicion);
  return esCondicion(valor) ? valor : null;
}

/* -------------------------------------------------------------------------
   Borrado y validaciones
   ---------------------------------------------------------------------- */

/** Borra todo lo que recuerda este navegador. Sin confirmación diferida. */
export function borrarTodo(): void {
  const store = almacen();
  if (!store) return;
  for (const clave of Object.values(CLAVES)) {
    try {
      store.removeItem(clave);
    } catch {
      /* nada que hacer */
    }
  }
}

/** ¿Hay algo guardado en esta pestaña? */
export function hayMemoria(): boolean {
  const store = almacen();
  if (!store) return false;
  return Object.values(CLAVES).some((clave) => store.getItem(clave) !== null);
}

/**
 * Validación mínima de correo: que tenga algo, una arroba y un punto después.
 * No se valida contra ninguna lista ni se consulta el dominio — eso sería
 * mandar el correo a alguna parte, que es justo lo que no hacemos.
 */
export function correoValido(valor: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
}

/** ¿El código escrito es el de la demo? Comparación exacta, sin espacios. */
export function codigoCorrecto(valor: string): boolean {
  return valor.replace(/\s/g, '') === CODIGO_DEMO;
}
