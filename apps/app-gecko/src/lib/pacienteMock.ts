/**
 * pacienteMock.ts — la persona del perfil. ES INVENTADA.
 *
 * ⚠️ Ninguno de estos datos viene de una persona real, ni de un registro, ni de
 * un dataset. Están escritos a mano para la demo y la pantalla lo declara a la
 * vista. No hay anonimización de por medio porque no hay nada que anonimizar.
 *
 * REGLA DURA 4 — ninguna afirmación clínica sin fuente. Por eso acá NO hay
 * metas terapéuticas, ni umbrales, ni frecuencias de control, ni resultados de
 * exámenes: cada uno de esos números necesitaría citar su guía, y este perfil
 * no es el lugar para eso. La fecha del control es un dato de agenda inventado
 * y está rotulado como tal, no una recomendación sobre cada cuánto controlarse.
 *
 * REGLA DURA 3 — el sistema no diagnostica. La condición que muestra el perfil
 * es la que la propia persona eligió en app-web y que un profesional ya le
 * había dicho. Acá no se confirma, no se matiza y no se cuestiona.
 */

/** Un dato del perfil: qué es, qué dice y de dónde salió. */
export interface DatoPerfil {
  etiqueta: string;
  valor: string;
  /** Aclaración al pie del dato. Siempre dice que es de ejemplo. */
  nota: string;
}

/** Nombre de pila de la persona inventada del perfil. */
export const NOMBRE_MOCK = 'Rosa';

export const PERFIL_MOCK: readonly DatoPerfil[] = [
  {
    etiqueta: 'Próximo control',
    valor: '3 de septiembre de 2026 · 10:20 h',
    nota: 'Fecha inventada para la demo. No es una recomendación sobre cada cuánto controlarse.',
  },
  {
    etiqueta: 'Dónde te atiendes',
    valor: 'CESFAM Las Acacias',
    nota: 'Establecimiento de ejemplo. No existe.',
  },
  {
    etiqueta: 'Quién te acompaña',
    valor: 'Carmen, enfermera del programa cardiovascular',
    nota: 'Persona de ejemplo. No es nadie del equipo ni de ningún centro.',
  },
] as const;
