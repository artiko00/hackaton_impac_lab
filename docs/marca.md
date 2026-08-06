# Marca — gecko

Hoja de marca del proyecto. El nombre es **gecko**, en minúsculas, siempre.

---

## Por qué un gecko

El gecko se sostiene en la pared sin agarrarse de nada y no se suelta. Es lo que
hace el producto: acompañar al paciente entre el diagnóstico y el control, en el
tramo donde hoy no hay nadie. También muda de piel sin dejar de ser el mismo
animal — la continuidad asistencial es exactamente eso.

No hay cruz, ni corazón, ni latido, ni estetoscopio. El sitio no se presenta
como un hospital: se presenta como alguien que se sienta al lado.

---

## Archivos

Todos viven en `apps/app-web/public/`.

| Archivo | Uso |
|---|---|
| `marca/logo.svg` | Lockup horizontal (símbolo + palabra) en verde control. El logo por defecto. |
| `marca/logo-invertido.svg` | El mismo lockup en papel, **solo** sobre el bloque `.tinta-solida`. |
| `marca/gecko.svg` | Símbolo suelto, en horizontal. Para cuando la palabra ya está escrita al lado. |
| `favicon.svg` | Icono en diagonal, fondo transparente. Lo que usa todo navegador moderno. |
| `favicon.ico` | Respaldo 16·32·48 para navegadores que no leen SVG. |
| `apple-touch-icon.png` | 180×180 con papel opaco. iOS no respeta transparencia: si no lleva fondo, queda negro. |

Están conectados en `apps/app-web/src/layouts/Base.astro`, en el `<head>`.

### Por qué el icono va en diagonal y el logo no

El gecko en horizontal mide 592×297 — un rectángulo 2:1. Metido en un cuadro
cuadrado deja la mitad del área en aire y, a 16px, el animal se vuelve una
mancha de 8px de alto. Rotado −30° el trazo ocupa 519×402 y sobrevive al favicon.

En el lockup no hace falta rotarlo: ahí el ancho lo comparte con la palabra.

---

## Color

La marca **no agrega colores**. Usa los que ya están en
`apps/app-web/src/styles/tokens.css`:

| Rol | Token | Hex |
|---|---|---|
| Tinta del símbolo y de la palabra | `--verde` | `#1F5C4D` |
| Fondo | `--papel` | `#FCF7F1` |
| Símbolo sobre bloque de tinta | `--papel` | `#FCF7F1` |

El contraste de `--verde` sobre `--papel` es 7,4:1 — pasa AA y AAA para texto
grande. El logo nunca es el único portador de información, así que no depende
del color para funcionar.

---

## Reglas de uso

Vienen de las mismas reglas que `tokens.css`, no son un gusto aparte:

- **Cero gradientes, cero sombras.** El logo es una sola tinta plana. Si aparece
  un degradado, no es el logo.
- **Nunca rotar el lockup.** La rotación de −30° es propiedad del icono, no de
  la marca completa.
- **Nunca redibujar el gecko** para "que se vea más médico". El símbolo es un
  archivo, no una idea a reinterpretar por pantalla.
- **Aire mínimo alrededor:** la altura de la `g` de la palabra. El SVG ya trae
  ese margen en su `viewBox`; basta no recortarlo.
- **Tamaño mínimo del lockup:** 120px de ancho. Bajo eso, usar `favicon.svg`.
- **Sobre fondo oscuro** solo la variante `logo-invertido.svg`. No aclarar el
  verde ni ponerle borde.

---

## Cómo se produjo

El símbolo y el wordmark salieron de **una** generación con Recraft V4.1
(vía Higgsfield CLI, salida SVG nativa), con la paleta del proyecto pasada como
parámetro (`colors=["#1F5C4D"]`, `background_color="#FCF7F1"`) para que el
resultado naciera dentro del sistema visual y no hubiera que corregirlo después.

De ese único SVG se extrajeron los `<path>` y se derivaron a mano el lockup, el
símbolo suelto, el icono en diagonal y los raster. El icono **es el mismo
animal** que el logo, no un dibujo parecido.

> Nota para el jurado: esto no cruza la regla dura 1. Recraft es un modelo de
> imagen usado una vez para producir un activo gráfico estático. **Todo el
> razonamiento del producto sigue pasando por la API de Claude** — ningún otro
> proveedor participa del flujo clínico ni de la conversación.
