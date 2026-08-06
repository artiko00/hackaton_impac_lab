# Proyecto Continuidad — Claude Impact Lab · Longevidad 2026

Solución de acompañamiento y continuidad asistencial para pacientes recién diagnosticados con enfermedades crónicas, construida para la **Línea 03 — Continuidad y Medicina de Precisión** del Claude Impact Lab · Longevidad (Santiago, 5–6 de agosto de 2026).

---

## El desafío

**Claude Impact Lab · Longevidad** es el primer Impact Lab del mundo dedicado a la longevidad. Lo ejecuta [Bendita IA](https://longevidad.benditaia.cl/) dentro del programa global de Anthropic, con Caja La Araucana como partner estratégico.

- **Reto país:** "Longevidad para todos en Chile"
- **Fechas de construcción:** 3–6 de agosto de 2026 (ventana válida). Jornadas presenciales: 5–6 de agosto, Parque La Florida, Santiago
- **Escala:** ~200 builders, ~50 equipos, 3 líneas de acción, 1 ganador por línea

### Línea 03 — Continuidad y Medicina de Precisión

> *"El paciente fue atendido. ¿Y ahora qué?"*

La línea identifica el seguimiento post-atención como el área sistémica sin cobertura. Sus focos son el monitoreo crónico persistente, la personalización terapéutica basada en datos y la autonomía funcional en adultos mayores.

**Nuestro proyecto ataca el primer foco: el monitoreo crónico persistente desde el momento del diagnóstico.**

---

## Nuestra tesis

> **Si el paciente diagnosticado como crónico se atendiera como corresponde —es decir, si asistiera a sus controles y tuviera acompañamiento— se descompensaría menos y no saturaría el sistema de salud.**

El corolario operativo: la descompensación no es un evento aleatorio, es el resultado predecible de una cadena de continuidad rota. Cada control perdido, cada duda sin responder y cada tratamiento abandonado en silencio es una señal temprana que hoy nadie captura hasta que el paciente reaparece en urgencias.

### Cadena causal que buscamos intervenir

```
Diagnóstico → (hoy: alta y espera pasiva) → control perdido → abandono
   → descompensación → urgencia / hospitalización → mayor carga y costo
```

```
Diagnóstico → onboarding + plan de controles → acompañamiento continuo
   → detección temprana de señales → contacto proactivo del equipo clínico
   → paciente compensado → menor presión sobre el sistema
```

### Contexto que sostiene la tesis

| Dato | Valor | Fuente |
|---|---|---|
| Prevalencia de hipertensión arterial (≥15 años) | 27,6 % | Encuesta Nacional de Salud 2016–2017, MINSAL |
| Prevalencia de diabetes mellitus tipo 2 (≥15 años) | 12,3 % | Encuesta Nacional de Salud 2016–2017, MINSAL |
| Frecuencia mínima de control en PSCV | cada 3 meses, equipo multidisciplinario | Orientación Técnica Programa de Salud Cardiovascular, MINSAL |
| Personas en lista de espera de atención en salud | ~2,4 millones | Comunicación oficial del Lab / prensa (por verificar contra fuente primaria) |
| Población mayor de 60 años proyectada a 2035 | 20 % | Claude Impact Lab · Longevidad |

> ⚠️ Toda cifra usada en el pitch debe quedar trazada a su fuente primaria. Ver [`docs/fuentes.md`](docs/fuentes.md) *(pendiente)*. La rúbrica descalifica afirmaciones clínicas sin fuente verificable.

---

## Alcance de la solución

### Punto de partida

El flujo **se activa en el momento del diagnóstico**, no cuando el paciente ya falló. Ese es el diferencial: intervenimos en la ventana en que el paciente todavía está en el sistema y es más receptivo.

### Patologías del MVP

Partimos con **dos condiciones**, ambas cubiertas por garantías GES y gestionadas por el Programa de Salud Cardiovascular (PSCV):

1. **Diabetes mellitus tipo 2**
2. **Hipertensión arterial**

Se eligieron porque comparten programa de seguimiento (PSCV), tienen guías clínicas nacionales explícitas, alta prevalencia, comorbilidad frecuente entre sí y un desenlace de descompensación bien tipificado. Eso permite validar el modelo de continuidad con reglas clínicas verificables antes de extender a otras condiciones.

### Qué hace la solución

| Etapa | Qué ocurre |
|---|---|
| **1. Onboarding al diagnóstico** | Se traduce el diagnóstico a lenguaje comprensible, se explica qué es la condición, qué controles corresponden y qué garantías GES tiene el paciente. |
| **2. Plan de continuidad** | Se construye el calendario de controles, exámenes y metas según la pauta del PSCV y el perfil del paciente. |
| **3. Acompañamiento persistente** | Contacto conversacional periódico: recordatorios, resolución de dudas, educación en salud, registro de adherencia y síntomas reportados. |
| **4. Detección de señales** | Se identifican patrones de riesgo de descompensación: controles no asistidos, abandono de tratamiento, síntomas de alarma, silencio prolongado. |
| **5. Escalamiento al equipo clínico** | Cartera priorizada para el profesional: quién necesita contacto proactivo hoy y por qué, con la evidencia que sustenta la alerta. |

### Fuera de alcance (límites duros)

- ❌ **No diagnostica.** El flujo parte de un diagnóstico ya emitido por un profesional.
- ❌ **No prescribe ni ajusta tratamiento.** Solo apoya la decisión del equipo clínico.
- ❌ **No reemplaza el control presencial.** Lo refuerza y lo hace más oportuno.
- ❌ **No opera con datos personales identificables.** Ver sección de datos.

---

## Datos y cumplimiento

Trabajamos **exclusivamente con datos anonimizados, agregados o sintéticos**, según la política del Lab.

**Fuentes habilitadas:**
- DEIS (MINSAL) — egresos hospitalarios, defunciones, dotación
- [datos.gob.cl](https://datos.gob.cl) — categoría salud
- FONASA — beneficiarios, prestaciones y gasto agregado
- BCN Ley Fácil — marco normativo
- Datasets curados del Lab
- Datos sintéticos que replican patrones reales sin exponer identidades

**Marco legal aplicable:**
- **Ley 19.628** — protección de datos personales (vigente hasta dic. 2026)
- **Ley 21.719** — nueva ley de protección de datos (vigencia 1 dic. 2026, con Agencia y sanciones)
- **Ley 20.584** — derechos del paciente y reserva de la ficha clínica

**Reglas no negociables:** privacy by design desde el prototipo, prohibida la re-identificación, nunca datos identificables de pacientes.

---

## Criterios de evaluación del Lab

La rúbrica es pública y visible durante las dos jornadas. Evalúa cuatro dimensiones:

1. **Problema y paciente** — especificidad del segmento e impacto cuantificado
2. **Datos responsables** — fuentes anonimizadas verificables, sin alucinaciones clínicas
3. **Uso de Claude y arquitectura** — implementación real de la API de Claude
4. **Funcionamiento demo y pitch** — demostración funcional en vivo

### Entregables

**Obligatorios:**
- [ ] Ficha de impacto (formulario estructurado)
- [ ] Video demo de 3–5 minutos
- [ ] Screenshot de consola Claude
- [ ] System prompt principal

**Opcionales con bonus:**
- [ ] Repositorio público *(este repo)*
- [ ] Schema de tools
- [ ] Declaración de herramientas Anthropic utilizadas (MCP, Agent SDK, Extended Thinking, Files API)

Los 12 equipos finalistas presentan 5 minutos ante el jurado. **El equipo debe poder explicar la arquitectura, las decisiones de modelo y el manejo de datos.**

### Causales de descalificación inmediata

- Ausencia de Claude como motor principal (se verifica en la consola de Anthropic)
- Uso de datos personales identificables (PII) o re-identificación
- Diagnóstico autónomo del paciente
- Afirmaciones clínicas sin fuente verificable
- Construcción fuera de la ventana 3–6 de agosto
- Incapacidad del equipo de explicar lo construido

---

## Arquitectura

La solución se organiza como un sistema multi-agente sobre la API de Claude. El detalle de roles, responsabilidades, herramientas y guardarraíles de cada agente está en **[AGENTS.md](AGENTS.md)**.

Las convenciones de trabajo con Claude Code en este repositorio están en **[CLAUDE.md](CLAUDE.md)**.

---

## Stack

**Frontend:** [Astro](https://astro.build) — **dos webs** responsive (vista móvil y vista escritorio), servidas como HTML prerenderizado con islas de interactividad. Sin app nativa, sin PWA instalable. Se entra por URL desde un QR.

- **app-web** (puerto 4321) es la web del diagnóstico y **no pide ningún dato**: sin login, sin formulario, ni un correo.
- **app-gecko** (puerto 4322) es la web de acompañamiento continuo y sí necesita un correo para poder avisar del control. Vive separada justo por eso: para que la primera pueda seguir prometiendo que no pide nada. Hoy su registro es un **mock declarado en pantalla**.

**Motor:** API de Claude, invocada desde un endpoint de servidor (el chat del brief emocional). Restricción firme: **Claude es el motor principal** y su uso debe ser verificable en la consola de Anthropic.

> El detalle de qué es estático, qué es isla de cliente y qué requiere servidor está en [`docs/brief-diseno.md`](docs/brief-diseno.md).

## Instalación y ejecución

El repo tiene **dos aplicaciones Astro independientes**, cada una con sus propias dependencias. **No es un workspace npm:** hay que instalar en cada una por separado.

| App | Carpeta | Puerto | Qué es |
|---|---|---|---|
| **app-web** | `apps/app-web` | 4321 | La web del diagnóstico: landing, menú de 3 botones, chat con Claude, apoyos y cuidados. Sin login, sin datos personales. |
| **app-gecko** | `apps/app-gecko` | 4322 | La web de acompañamiento continuo: registro con correo, código y perfil. Hoy es un **mock declarado en pantalla**, no un registro real. |

### 1 · Clonar

```bash
git clone https://github.com/artiko00/hackaton_impac_lab.git
cd hackaton_impac_lab
```

### 2 · La API key de Claude (solo app-web)

```bash
cd apps/app-web
cp .env.example .env
# editar .env y poner: ANTHROPIC_API_KEY=sk-ant-...
```

**Sin la key el sitio funciona igual, pero el chat entra en modo simulado** y lo declara con un aviso visible: las respuestas vienen de un guion de ejemplo y no de Claude. Eso es esperado, no es una falla — sirve para revisar la interfaz sin credenciales.

**Para la demo ante el jurado la key es obligatoria.** La primera causal de descalificación es la ausencia de Claude como motor.

La key nunca se commitea: `.env` está en el `.gitignore`.

### 3 · Levantar

Una terminal por app:

```bash
# terminal 1
cd apps/app-web && npm install && npm run dev     # http://localhost:4321

# terminal 2
cd apps/app-gecko && npm install && npm run dev   # http://localhost:4322
```

> **Las dos tienen que estar levantadas al mismo tiempo** para recorrer el flujo completo: el tercer botón del menú salta de app-web a app-gecko. Si solo levantas app-web, ese botón lleva a una página que no responde.

### 4 · Recorrido para revisar

1. `http://localhost:4321` — elegir **Diabetes** o **Hipertensión**
2. Cae en `/menu/<condicion>`, con los tres botones
3. **«Quiero entender qué tengo»** → el chat con Claude
4. **«¿Qué me corresponde?»** → el catálogo de apoyos
5. **«Quiero que me acompañen después de hoy»** → salta a app-gecko (puerto 4322). Ahí el correo viene precargado con uno sintético y el código de la demo es `123456`, escrito en la propia pantalla.

Si la landing muestra el atajo de reentrada, es porque el navegador recuerda una visita anterior. Se limpia con **«Borrar lo que recuerda»** al pie.

### Build de producción

```bash
cd apps/app-web   && npm run build
cd apps/app-gecko && npm run build
```

Al desplegar, app-web necesita `PUBLIC_URL_APP_GECKO` apuntando a la URL pública de app-gecko. Si no se define, cae a `http://localhost:4322`, que solo sirve en desarrollo.

## Texto grande: la regla que hay que respetar al escribir copy

Las 12 pantallas del producto se verificaron a 360 px con el texto del navegador al 200 %, y ninguna desborda en horizontal. **Eso se rompe fácil**, así que al escribir copy nuevo:

- **Ninguna palabra de un botón debería pasar de ~8 letras.** A 200 % una palabra de 12 letras pide más ancho que un teléfono completo y no hay CSS que lo salve sin dejarla ilegible. Por eso el botón dice «Presión alta» y no «Hipertensión», y «¿Qué apoyos tengo?» y no «¿Qué me corresponde?».
- **Los nombres oficiales sí pueden partirse**, porque no se pueden acortar sin falsearlos. Llevan `overflow-wrap: anywhere` vía `.nombre-oficial` en `tokens.css` y sus equivalentes por pantalla. Si agregas una pantalla con nombres de programas o documentos, aplica lo mismo.
- **Al medir, compara `scrollWidth` con `clientWidth`, no con `innerWidth`.** La barra de scroll vertical se come ~15 px: contra `innerWidth` una pantalla con 11 px de desborde real da «ok».

## Pendientes conocidos

Cosas detectadas y **no resueltas**. Están acá para que nadie las redescubra ni las presente como sorpresa ante el jurado.

| Pendiente | Detalle | Impacto |
|---|---|---|
| **El perfil de app-gecko no está definido** | El copy del tercer botón («Quiero que me acompañen después de hoy») es deliberadamente vago porque todavía no se decidió qué hace el perfil: ¿recordatorios del control, guardar progreso, seguimiento con el equipo clínico? | Alto para el pitch: sin esto, el botón promete algo que no se puede explicar. |
| **Claude quedó opcional en el flujo** | Al no haber brief obligatorio, el paciente puede completar el recorrido sin usar el chat. Ver [flujo-usuario.md](docs/flujo-usuario.md#riesgo-frente-a-la-rúbrica-del-lab). | Alto ante la rúbrica. Mitigado con jerarquía visual: la demo entra por el botón verde. |
| **El catálogo de apoyos es semilla** | Los datos de `lib/apoyos.ts` están pendientes de verificar y el sitio lo declara al pie de la lista. | Alto: la regla dura 4 exige fuente para toda afirmación. |
| **Fechas de la rúbrica** | La plataforma del Lab dice «6 mayo» y «7 mayo»; el Lab es en agosto. Ver [rubrica.md](docs/rubrica.md). | Bajo, pero conviene confirmarlo con la organización. |

## Estructura del proyecto

```
.
├── README.md                  # Este archivo: desafío, tesis, alcance y cómo levantarlo
├── CLAUDE.md                  # Convenciones para trabajar con Claude Code en el repo
├── AGENTS.md                  # Arquitectura multi-agente de la solución
├── apps/
│   ├── app-web/               # Web del diagnóstico · puerto 4321
│   │   ├── src/pages/         # landing · menu · conversacion · cuidados · apoyos · papeles
│   │   ├── src/pages/api/     # chat.ts — el único endpoint de servidor (llama a Claude)
│   │   ├── src/lib/           # condiciones · apoyos · memoria · alarma · enlaces
│   │   ├── src/styles/        # tokens.css — el contrato visual del producto
│   │   └── public/marca/      # logo, símbolo y variante invertida
│   └── app-gecko/             # Web de acompañamiento · puerto 4322 · registro MOCK
│       ├── src/pages/         # index (correo) · codigo (OTP) · perfil
│       ├── src/lib/demo.ts    # el mock: correo sintético, código fijo, sessionStorage
│       └── src/styles/        # tokens.css (copia de app-web) + campos.css (inputs)
└── docs/
    ├── viaje-usuario.md       # Recorrido del paciente desde el diagnóstico
    ├── flujo-usuario.md       # Estados, transiciones y pantallas
    ├── catalogo-apoyos.md     # Catálogo de beneficios (semilla, por verificar)
    ├── brief-diseno.md        # Brief para solicitar 3 propuestas de diseño
    ├── cifras-pscv.md         # Cifras del PSCV con su fuente primaria
    ├── marca.md               # Hoja de marca: archivos, color y reglas de uso
    ├── rubrica.md             # Rúbrica de evaluación del Lab, transcrita
    ├── pitch.md               # Pitch y argumento ante el jurado
    ├── capturas/              # Capturas de pantalla del sitio
    └── entregables/           # Entregables del formulario del Lab
```

> `tokens.css` está **duplicado** en las dos apps a propósito (no hay workspace que compartir). Si cambia en `app-web`, hay que sincronizarlo en `app-gecko`.

## Equipo

- artiko00

## Licencia

Pendiente de definir. Cada equipo retiene los derechos sobre su trabajo según las bases del Lab.

---

## Enlaces

- [Sitio del Lab](https://longevidad.benditaia.cl/)
- [Bases del Lab](https://longevidad.benditaia.cl/bases)
- [Política de datos](https://longevidad.benditaia.cl/es/wiki-legal)
- [Código de conducta](https://longevidad.benditaia.cl/codigo-conducta)
