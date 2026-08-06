/**
 * memoria.ts — memoria de sesión del navegador.
 *
 * REGLA DURA: aquí NO entra nada que identifique a una persona.
 * Solo se guarda: la condición elegida, cuántos bloques de cuidados leyó y
 * qué documentos marcó. Nada más. Ni nombre, ni RUT, ni teléfono, ni correo.
 *
 * Por defecto sessionStorage: al cerrar la pestaña se olvida solo.
 *
 * Todas las funciones son SEGURAS en el servidor: si no hay `window`
 * devuelven el valor neutro y no lanzan.
 */

import type { Condicion } from './condiciones';
import { esCondicion } from './condiciones';

/** Claves exactas en sessionStorage. No inventar otras. */
export const CLAVES = {
  condicion: 'ac.condicion',
  progreso: 'ac.progreso',
  documentos: 'ac.documentos',
} as const;

/** Foto completa de lo que recuerda este navegador. */
export interface EstadoMemoria {
  condicion: Condicion | null;
  /** Bloques de cuidados completados: 0 a 5. */
  progreso: number;
  /** true cuando progreso >= TOTAL_BLOQUES (5). */
  cuidadosCompletos: boolean;
  /** Claves de documentos marcados con ☑ (solo en memoria de sesión). */
  documentosMarcados: string[];
}

const TOTAL_BLOQUES = 5;

/** ¿Estamos en el navegador y hay sessionStorage disponible? */
function almacen(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    return window.sessionStorage;
  } catch {
    // Modo privado o storage bloqueado: el sitio sigue funcionando sin memoria.
    return null;
  }
}

function leerCrudo(clave: string): string | null {
  return almacen()?.getItem(clave) ?? null;
}

function escribirCrudo(clave: string, valor: string): void {
  try {
    almacen()?.setItem(clave, valor);
  } catch {
    /* sin memoria, sin drama */
  }
}

/* -------------------------------------------------------------------------
   Condición
   ---------------------------------------------------------------------- */

/** Devuelve la condición recordada, o null si este navegador llega limpio. */
export function leerCondicion(): Condicion | null {
  const valor = leerCrudo(CLAVES.condicion);
  return esCondicion(valor) ? valor : null;
}

/** Guarda la condición elegida en la landing. */
export function guardarCondicion(condicion: Condicion): void {
  escribirCrudo(CLAVES.condicion, condicion);
}

/* -------------------------------------------------------------------------
   Progreso de cuidados
   ---------------------------------------------------------------------- */

/** Bloques de cuidados completados (0–5). */
export function leerProgreso(): number {
  const bruto = Number.parseInt(leerCrudo(CLAVES.progreso) ?? '', 10);
  if (Number.isNaN(bruto) || bruto < 0) return 0;
  return Math.min(bruto, TOTAL_BLOQUES);
}

/** Fija el progreso. Nunca retrocede: guarda el máximo entre lo nuevo y lo viejo. */
export function guardarProgreso(bloquesCompletados: number): number {
  const valor = Math.max(0, Math.min(TOTAL_BLOQUES, Math.trunc(bloquesCompletados)));
  const nuevo = Math.max(valor, leerProgreso());
  escribirCrudo(CLAVES.progreso, String(nuevo));
  return nuevo;
}

/** Marca los 5 bloques como leídos. No abre nada: es avance de lectura. */
export function marcarCuidadosCompletos(): void {
  escribirCrudo(CLAVES.progreso, String(TOTAL_BLOQUES));
}

/** true si ya leyó los 5 bloques. */
export function cuidadosCompletos(): boolean {
  return leerProgreso() >= TOTAL_BLOQUES;
}

/** Cuántos bloques de cuidados le faltan por leer. */
export function bloquesRestantes(): number {
  return Math.max(0, TOTAL_BLOQUES - leerProgreso());
}

/* -------------------------------------------------------------------------
   Documentos marcados (☐ / ☑) — SOLO memoria de sesión, nunca se sube nada
   ---------------------------------------------------------------------- */

/** Lista de claves de documentos marcados. */
export function leerDocumentosMarcados(): string[] {
  const bruto = leerCrudo(CLAVES.documentos);
  if (!bruto) return [];
  try {
    const parseado: unknown = JSON.parse(bruto);
    return Array.isArray(parseado) ? parseado.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

/** ¿Este documento está marcado? */
export function documentoMarcado(clave: string): boolean {
  return leerDocumentosMarcados().includes(clave);
}

/** Marca o desmarca. Devuelve el estado resultante (true = marcado ☑). */
export function alternarDocumento(clave: string): boolean {
  const actuales = leerDocumentosMarcados();
  const yaEstaba = actuales.includes(clave);
  const siguiente = yaEstaba ? actuales.filter((c) => c !== clave) : [...actuales, clave];
  escribirCrudo(CLAVES.documentos, JSON.stringify(siguiente));
  return !yaEstaba;
}

/* -------------------------------------------------------------------------
   Lectura completa, resumen y borrado
   ---------------------------------------------------------------------- */

/** Foto completa del estado recordado. */
export function leerMemoria(): EstadoMemoria {
  const progreso = leerProgreso();
  return {
    condicion: leerCondicion(),
    progreso,
    cuidadosCompletos: progreso >= TOTAL_BLOQUES,
    documentosMarcados: leerDocumentosMarcados(),
  };
}

/** ¿Hay algo recordado? Si es false, la landing NO muestra el atajo de reentrada. */
export function hayMemoria(): boolean {
  const { condicion, progreso, documentosMarcados } = leerMemoria();
  return condicion !== null || progreso > 0 || documentosMarcados.length > 0;
}

/**
 * Texto a la vista para el pie: "diabetes, cuidados completos".
 * Devuelve null si no hay nada que recordar.
 */
export function resumenMemoria(): string | null {
  const estado = leerMemoria();
  const partes: string[] = [];
  if (estado.condicion) partes.push(estado.condicion);
  if (estado.cuidadosCompletos) partes.push('cuidados completos');
  else if (estado.progreso > 0) partes.push(`${estado.progreso} de ${TOTAL_BLOQUES} cuidados`);
  if (estado.documentosMarcados.length > 0) {
    partes.push(`${estado.documentosMarcados.length} documentos marcados`);
  }
  return partes.length > 0 ? partes.join(', ') : null;
}

/** Borra TODO lo que recuerda este navegador. Sin confirmación diferida. */
export function borrarMemoria(): void {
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
