# Rúbrica de Evaluación

> Transcripción de la rúbrica publicada en la plataforma del Lab
> (`longevidad.benditaia.cl/app` → pestaña **Rúbrica**), capturada el
> 6 de agosto de 2026. Dimensiones, criterios y pesos con los que se evaluará
> el proyecto.

**Impact Lab Longevidad 2026 · Escala 1–5**

Cada dimensión tiene dos criterios que pesan **50% cada uno** dentro de ella.
Los criterios marcados con `IA` se evalúan automáticamente sobre campos del
formulario de entregables; el resto son observación humana del mentor o del
jurado.

## Resumen de pesos

| Fase | Evaluador | Dimensión | Peso |
|---|---|---|---:|
| Fase 1 · 6 mayo | Mentor | Problema y población | 12% |
| Fase 1 · 6 mayo | Mentor | Responsabilidad clínica | 12% |
| Fase 1 · 6 mayo | Mentor | Construyó con Claude | 16% |
| Fase 3 · 7 mayo | Juez | Funciona | 24% |
| Fase 3 · 7 mayo | Juez | Impacto real | 21% |
| Fase 3 · 7 mayo | Juez | Defensa | 15% |
| | | **Total** | **100%** |

El mentor controla el **40%** y el jurado el **60%**. La dimensión de mayor
peso individual es **Funciona (24%)**.

---

## Mentor · Fase 1 · 6 mayo

### Problema y población — 12%

| Criterio | Peso | Cómo se verifica |
|---|---:|---|
| La población está nombrada de forma específica, no "los pacientes". `IA` | 50% | Campo `segmento_ciudadano`: condición de salud o etapa vital + algún eje adicional (edad, territorio, sistema previsional). |
| El impacto está cuantificado con un número y una fuente oficial verificable. `IA` | 50% | Campos `impacto_cuantificado` y `fuente_impacto_url` (dominio oficial). |

### Responsabilidad clínica — 12%

| Criterio | Peso | Cómo se verifica |
|---|---:|---|
| Cita al menos 2 fuentes oficiales de salud con URL. `IA` | 50% | Campo `fuentes_regulatorias` con ≥2 URLs de organismos oficiales. |
| Declara explícitamente qué no hace el agente y cuándo deriva a un profesional. `IA` | 50% | Campos `agente_no_hace` y `agente_deriva` del entregable técnico. |

### Construyó con Claude — 16%

| Criterio | Peso | Cómo se verifica |
|---|---:|---|
| El mentor vio el agente funcionando, aunque sea parcialmente. | 50% | Observación directa del mentor en el venue. No requiere que el equipo suba nada. |
| Claude es el motor de la solución, no un agregado decorativo. | 50% | Observación del mentor: si se saca a Claude, ¿la solución deja de funcionar? |

---

## Juez · Fase 3 · 7 mayo

### Funciona — 24%

| Criterio | Peso | Cómo se verifica |
|---|---:|---|
| La demo se ejecuta en vivo sin caerse. | 50% | Observación durante el pitch. |
| Se ven en pantalla el input y el output del agente. | 50% | Observación durante el pitch: no alcanza con mostrar diapositivas del flujo. |

### Impacto real — 21%

| Criterio | Peso | Cómo se verifica |
|---|---:|---|
| Resuelve algo que hoy esa población no puede resolver. | 50% | Queda claro qué hace hoy esa persona sin la solución, y por qué esto es mejor. |
| El canal de adopción es concreto y realista para esa población. | 50% | Canal nombrado (WhatsApp, CESFAM, app de la aseguradora…) y por qué llega a esa gente. |

### Defensa — 15%

| Criterio | Peso | Cómo se verifica |
|---|---:|---|
| Responde las preguntas del Q&A sin evadir. | 50% | Observación del jurado durante los 2 minutos de Q&A. |
| El equipo sostiene la decisión clínica: sabe por qué su agente deriva cuando deriva. | 50% | Respuesta del equipo al preguntarle por los límites de su agente. |

---

## Observaciones sobre la transcripción

Esto no viene de la rúbrica: son cosas que aparecieron al transcribirla.

- **Las fechas dicen "mayo".** La rúbrica etiqueta Fase 1 como *6 mayo* y
  Fase 3 como *7 mayo*, pero el Lab es el **5–6 de agosto de 2026** según
  nuestra propia documentación. Conviene confirmarlo con la organización antes
  de planificar contra esas fechas: puede ser un texto sin actualizar en la
  plataforma.
- **No aparece Fase 2.** La rúbrica salta de Fase 1 a Fase 3. O la Fase 2 no
  puntúa, o su bloque no estaba visible en la captura.
- **Cuatro criterios se evalúan por IA sobre campos del formulario**, no sobre
  el repositorio ni sobre el pitch. Esos cuatro dependen enteramente de cómo se
  llenen `segmento_ciudadano`, `impacto_cuantificado`, `fuente_impacto_url`,
  `fuentes_regulatorias`, `agente_no_hace` y `agente_deriva`.
- **El mentor tiene que ver el agente corriendo en el venue** (16% de la nota
  total). No se sube nada: si no lo ve, no hay forma de recuperar ese puntaje.
