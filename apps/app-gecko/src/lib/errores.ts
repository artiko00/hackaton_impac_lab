/**
 * errores.ts — mostrar y limpiar el error de un campo. Solo cliente.
 *
 * El error se dice de tres formas a la vez, y ninguna es solo color:
 *   1. TEXTO visible bajo el campo (lo que de verdad informa).
 *   2. aria-invalid en el input, para el lector de pantalla.
 *   3. Borde rojo en el campo, como refuerzo.
 *
 * Además devuelve el foco al campo: quien usa lupa o zoom 200% no ve el
 * mensaje si el foco se queda en el botón, más abajo.
 */

/** Marca el campo con error y escribe el mensaje. Deja el foco en el input. */
export function mostrarError(input: HTMLInputElement, mensaje: string): void {
  const campo = input.closest('[data-campo]');
  const destino = campo?.querySelector<HTMLElement>('[data-error]');
  if (destino) {
    destino.textContent = mensaje;
    destino.classList.remove('oculto');
  }
  campo?.classList.add('campo--error');
  input.setAttribute('aria-invalid', 'true');
  input.focus();
}

/** Borra el error. Se llama en cuanto la persona vuelve a escribir. */
export function limpiarError(input: HTMLInputElement): void {
  const campo = input.closest('[data-campo]');
  const destino = campo?.querySelector<HTMLElement>('[data-error]');
  if (destino) {
    destino.textContent = '';
    destino.classList.add('oculto');
  }
  campo?.classList.remove('campo--error');
  input.removeAttribute('aria-invalid');
}
