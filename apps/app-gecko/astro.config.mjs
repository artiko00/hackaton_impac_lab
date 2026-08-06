// @ts-check
import { defineConfig } from 'astro/config';

// Configuración de app-gecko — la segunda web del producto: registro y perfil.
//
// output: 'static' y SIN adaptador de servidor, a diferencia de app-web.
// Acá no hay nada que correr en el servidor: el "envío" del código y su
// validación son de cliente, y el código es fijo y está declarado en pantalla.
// No tener servidor es además la garantía más fuerte de que ningún correo
// termina en un log.
//
// Puerto 4322: app-web usa el 4321 y las dos corren en paralelo en la demo.
export default defineConfig({
  output: 'static',
  // Sin integraciones de UI, sin Tailwind, sin librerías de iconos.
  integrations: [],
  build: {
    // Un solo archivo de estilos: el sitio tiene que cargar con conexión mala.
    inlineStylesheets: 'auto',
  },
  server: {
    port: 4322,
    host: true,
  },
});
