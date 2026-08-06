# Flujo de usuario

Especificación de estados, transiciones y pantallas. Complementa [viaje-usuario.md](viaje-usuario.md), que explica el *por qué*; este documento define el *qué pasa exactamente*.

> **Cambio de agosto de 2026.** El brief emocional conversacional dejó de ser el arranque obligatorio. Al elegir su condición, el paciente cae **directo en un menú de 3 botones libres**, y el hilo con Claude vive detrás del botón 1. Desaparecieron `S2_BRIEF` como paso obligado, `S3_BLOQUEO` y `S5_MENU_DESBLOQUEADO`: **ya no hay gating**. El riesgo que introduce este cambio está escrito abajo, en [Riesgo frente a la rúbrica del Lab](#riesgo-frente-a-la-rúbrica-del-lab).

---

## Diagrama de flujo

```mermaid
flowchart TD
    A[Consulta médica<br/>Diagnóstico confirmado] --> B[Profesional muestra QR]
    B --> C{¿Paciente escanea?}
    C -->|No| Z1[Fin: no ingresa<br/>fuga en momento cero]
    C -->|Sí| D[Landing web<br/>sin login]

    D --> E{Elige condición}
    E -->|Diabetes tipo 2| F[Menú de 3 botones<br/>los tres LIBRES]
    E -->|Hipertensión| F

    F --> B1[B1 · Quiero entender qué tengo<br/>hilo con Claude · verde]
    F --> B2[B2 · ¿Qué me corresponde?<br/>catálogo de apoyos]
    F --> B3[B3 · Quiero que me acompañen<br/>después de hoy]

    B1 --> S[Salida del hilo:<br/>Ver mis cuidados · Volver al menú]
    S --> K[Cuidados: 5 bloques<br/>uno a la vez, con fuente citada]
    K -->|Termina el bloque 5| F

    B2 --> O[Detalle del apoyo:<br/>institución · beneficio ·<br/>requisitos · documentos]
    O --> Q[Vista consolidada:<br/>papeles que te van a pedir]

    B3 --> Z2[Sale de app-web<br/>app-gecko pide correo]

    K --> R[Salida: el paciente sabe<br/>qué tiene, qué hacer y qué llevar]
    Q --> R

    U[Botón fijo<br/>Me siento mal ahora] --> V[Pantalla de urgencia<br/>terminal]

    style Z1 fill:#fee,stroke:#c33
    style R fill:#efe,stroke:#3a3
    style V fill:#fee,stroke:#c33
    style Z2 fill:#ffd,stroke:#cc3
```

El botón de derivación cuelga de `Base.astro`: está en **toda** pantalla y no depende de en qué estado va el paciente. Por eso en el diagrama entra por el costado y no desde un estado en particular.

---

## Máquina de estados

| Estado | Entrada | Qué ve el paciente | Salidas posibles |
|---|---|---|---|
| `S0_QR` | Escaneo del QR | — | → `S1_LANDING` |
| `S1_LANDING` | Carga de la web | Dos botones: Diabetes / Hipertensión | → `S2_MENU` (con condición fijada) |
| `S2_MENU` | Condición elegida | Línea de contención + 3 botones **libres** | → `S3_HILO` (B1) · → `S4_APOYOS` (B2) · → `S9_APP_GECKO` (B3) |
| `S3_HILO` | Toca B1, o "Tengo otra duda" en cualquier pantalla | Conversación con Claude en vivo: la enfermera habla primero y el paciente responde tocando botones | → `S3a_SALIDA` (al cerrar el hilo) |
| `S3a_SALIDA` | Fin del hilo | "Ver mis cuidados" (verde) · "Volver a mis tres opciones" · "Tengo otra duda" | → `S5_CUIDADOS` · → `S2_MENU` · → `S3_HILO` |
| `S4_APOYOS` | Toca B2 | Lista de apoyos filtrada por condición | → `S4a_DETALLE` · → `S4b_PAPELES` · → `S3_HILO` |
| `S4a_DETALLE` | Toca un apoyo | Institución, beneficio, requisitos, documentos, dónde, vigencia, fuente | → `S4_APOYOS` |
| `S4b_PAPELES` | Toca "todos los papeles juntos" | Lista consolidada y deduplicada de documentos | → `S4_APOYOS` |
| `S5_CUIDADOS` | Salida del hilo, o URL directa | 5 bloques con fuente citada, **uno a la vez** | → `S2_MENU` (al terminar el bloque 5) · → `S3_HILO` |
| `S9_APP_GECKO` | Toca B3 | **Otro sitio**: la app de acompañamiento continuo, que sí pide correo | Fuera del alcance de este documento |
| `S8_URGENCIA` | Botón fijo "Me siento mal ahora", en cualquier estado | Pantalla de urgencia con el número. Es **terminal** | — |

### Invariantes

- `S1_LANDING` **nunca** pide datos. Ni nombre, ni RUT, ni teléfono, ni correo. Tampoco lo hace ninguna otra pantalla de app-web: no existe un `<input>` en todo el sitio.
- La condición elegida en `S1` **filtra todo** el contenido posterior. No hay contenido genérico.
- **No hay gating.** Los tres botones de `S2_MENU` están libres desde el primer segundo. No hay orden obligatorio, no hay candado y ninguna pantalla revisa la memoria de sesión para dejar entrar.
- El **progreso de los 5 bloques sigue existiendo**, pero es solo avance de lectura: sirve para retomar donde quedó y para lo que muestra el pie de memoria. No desbloquea nada.
- `S5_CUIDADOS` **no tiene botón propio en el menú** y aun así no queda huérfana: entra por la salida del hilo (acción verde) y por URL directa. Es donde vive la regla dura 4 y no puede quedar sin puerta.
- `S9_APP_GECKO` recibe **solo la condición** por query param (`?c=diabetes` o `?c=hipertension`): una de dos palabras, cero PII. Nada más viaja en esa URL.
- Ningún estado emite diagnóstico, prescripción ni ajuste de tratamiento. `S2_MENU` **explica** un diagnóstico ya emitido en el box; nunca lo insinúa.
- Todo contenido clínico mostrado lleva fuente citada visible o accesible.

---

## Detalle por pantalla

### P1 · Landing

| Elemento | Definición |
|---|---|
| Copy principal | Pregunta directa sobre el diagnóstico recibido |
| Acciones | 2 botones grandes, igual jerarquía |
| Elementos prohibidos | Login, formulario, menú, banner, cookie wall que bloquee |
| Tiempo objetivo | El paciente decide en < 5 segundos |

### P2 · Menú de 3 — la pantalla de entrada

Lo primero que ve tras elegir su condición. **Estática, sin JavaScript propio**: son tres enlaces.

| Elemento | Definición |
|---|---|
| Línea de contención | La carga el encabezado, ya no el brief. Usa la forma **coloquial** del diagnóstico ("la presión alta"), no el término técnico: «Te dijeron que tienes **la presión alta**. No tienes que entenderlo todo hoy.» |
| Titular | «¿Por dónde quieres empezar?» |
| B1 | «Quiero entender qué tengo» · *Conversemos · 3 minutos, sin palabras raras* · **verde** · → el hilo con Claude |
| B2 | «¿Qué me corresponde?» · *GES, FOFAR y convenios de farmacia* · **primario (tinta)** · → apoyos |
| B3 | «Quiero que me acompañen después de hoy» · *En otro sitio · te pedirá tu correo* · **contorno** · → app-gecko con `?c=<condicion>` |
| Estado de los botones | Los tres libres. Sin candado, sin orden obligatorio, sin mensaje de "se abre cuando termines" |
| En escritorio | Siguen **apilados**: en fila los tres pesarían igual |

B3 es **provisorio a propósito**: el perfil de la app de acompañamiento todavía no está definido. Lo que sí está decidido es que vive en otro sitio y que pide correo — app-web no pide nada, nunca —, y el subtítulo lo advierte antes de que la persona toque. La URL se configura con `PUBLIC_URL_APP_GECKO`.

### P3 · El hilo con Claude — detrás de B1

| Elemento | Definición |
|---|---|
| Quién habla primero | La IA, sin esperar input |
| Extensión | Breve: pocos turnos, ritmo de conversación real |
| Tono | Cálido, directo, sin tecnicismos, sin infantilizar |
| Input del paciente | **Botones, nunca teclado.** No hay `<input>` ni `<textarea>` |
| Estados de espera | Frase escrita para el momento + puntos de escritura + streaming token a token |
| Si falla la IA | AVISO DE LA PÁGINA con borde propio. El fallback es **saltar** la conversación, jamás simularla |
| Sin API key | AVISO DE LA PÁGINA visible que dice que la conversación está simulada. Nunca se hace pasar por Claude |
| Cierre | La **salida**: "Ver mis cuidados" (verde), "Volver a mis tres opciones" y "Tengo otra duda" |

### P4 · Cuidados

| Elemento | Definición |
|---|---|
| Contenido | Específico por condición: día a día, alimentación, actividad física, adherencia, señales de alarma |
| Formato | Un bloque a la vez, también en escritorio. El avance es un ancla: funciona sin JavaScript |
| Fuentes | Visibles en cada bloque, con el marcador de dato pendiente de verificar |
| Contador | Mide **avance de lectura**: "Faltan 3 bloques por leer". Ya no promete abrir nada |
| Cierre | El bloque 5 vuelve al menú de 3. Sin confeti |

### P5 · Lista de apoyos

| Elemento | Definición |
|---|---|
| Orden | Por impacto para el paciente (primero lo gratuito y de acceso inmediato) |
| Card mínima | Institución + beneficio en una línea |
| Filtro | Solo apoyos aplicables a la condición elegida |
| Acceso a documentos | Atajo visible a la vista consolidada |

### P6 · Detalle de un apoyo

Campos obligatorios, todos visibles sin scroll oculto:

```
INSTITUCIÓN     Farmacias Cruz Verde
TIPO            Convenio
BENEFICIO       Descuento en medicamentos del tratamiento crónico
REQUISITOS      Ser beneficiario FONASA · diagnóstico vigente
DOCUMENTOS      ▸ Cédula de identidad (ambos lados)
                ▸ Receta médica vigente (máx. 6 meses)
DÓNDE           Locales en convenio
VIGENCIA        Receta válida 6 meses
FUENTE          [enlace oficial]
```

### P7 · Documentos consolidados

| Elemento | Definición |
|---|---|
| Qué muestra | Lista deduplicada de todos los documentos que le pedirán, con su detalle de formato |
| Por cada documento | Qué es, en qué formato lo piden, en qué apoyos se lo van a pedir |
| Qué NO hace | **No almacena documentos.** Solo los lista. Guardarlos sería PII |

---

## Riesgo frente a la rúbrica del Lab

Hay que decirlo con todas sus letras: **al quedar el hilo detrás de un botón opcional, el paciente puede completar el flujo entero sin usar Claude ni una vez.** Puede entrar, tocar "¿Qué me corresponde?", juntar sus papeles y salir.

Eso choca con dos criterios de la rúbrica:

- «Claude es el motor de la solución, no un agregado decorativo».
- «Se ven en pantalla el input y el output del agente».

**Mitigación elegida:** el botón 1 es el **verde** y es el primero. En este sistema visual el verde es la acción que abre camino y aparece una sola vez por pantalla, así que marca el recorrido natural sin bloquear los otros dos. La demo en vivo entra por ahí.

**Lo que la mitigación no resuelve:** sigue siendo una elección del paciente, no una garantía del flujo. Si el jurado toca el botón 2 primero, no ve a Claude. Queda como decisión abierta si el pitch necesita algo más — por ejemplo que el catálogo de apoyos también pase por el agente — y esa decisión no está tomada.

---

## Puntos de fuga y mitigación

| Punto | Riesgo | Mitigación |
|---|---|---|
| Momento cero | El paciente no escanea el QR | El profesional lo presenta como parte de la indicación, no como algo opcional |
| Landing | No sabe cuál de las dos condiciones tiene | Copy que use el lenguaje del diagnóstico, no el término técnico |
| Menú | Tres opciones y ninguna obligatoria: puede quedarse mirando | Una sola línea de contención, un titular con la pregunta y el verde marcando por dónde empezar |
| Menú | Se va por B1 y nunca vuelve a ver los apoyos | La salida del hilo y toda pantalla posterior tienen puerta de vuelta al menú |
| Menú → B3 | Sale a otro sitio y no vuelve | El subtítulo advierte que es otro sitio y que pedirá correo, antes de tocar |
| Cuidados | Ya no tienen botón propio: se pueden volver invisibles | Son la acción **verde** de la salida del hilo, y el bloque 5 devuelve al menú |
| Cuidados | Muro de texto | Un bloque a la vez, contenido dosificado |
| Apoyos | Lista genérica sin utilidad práctica | Institución concreta + documentos exactos. Es todo el valor del botón |
| Salida | Cierra la web y no vuelve | B3 existe justamente para eso, y por eso vive en otro sitio: el reenganche necesita un dato de contacto que app-web no va a pedir |

---

## Métricas del flujo

Instrumentar sin PII, solo eventos agregados:

| Métrica | Qué mide |
|---|---|
| Tasa de escaneo | Escaneos / diagnósticos entregados |
| Selección de condición | Llega a `S2_MENU` |
| Reparto del menú | Qué proporción toca B1, B2 y B3 |
| **Uso de Claude** | Llega a `S3_HILO`. Es la métrica que vigila el riesgo de la rúbrica |
| Completitud del hilo | Llega a `S3a_SALIDA` |
| Lectura de cuidados | Llega a `S5_CUIDADOS`, y cuántos bloques lee |
| Consulta de apoyos | Llega a `S4_APOYOS` |
| Profundidad | Abre al menos un `S4a_DETALLE` |
| Salto al acompañamiento | Toca B3 |

> La métrica que importa para la tesis no está en este flujo: es la **asistencia al primer control**. Este flujo la habilita; medirla requiere el acompañamiento persistente del agente 3, que es justamente lo que vive detrás de B3.

---

## Pendientes

- [x] ~~Definir B3~~ — resuelto: «Quiero que me acompañen después de hoy», a la app de acompañamiento continuo (`PUBLIC_URL_APP_GECKO`) con la condición como query param. El **perfil de esa app sigue sin definir**: el botón y su copy son provisorios.
- [ ] Definir si el catálogo de apoyos también pasa por el agente, para que el flujo no pueda completarse sin Claude
- [ ] Definir si hay persistencia entre sesiones sin login
- [ ] Definir el enganche con el acompañamiento continuo post-flujo
- [ ] Validar con usuarios reales que la línea de contención del menú alcanza sin el brief conversacional previo
- [ ] Definir comportamiento sin conexión
