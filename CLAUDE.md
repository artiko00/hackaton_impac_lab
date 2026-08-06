# CLAUDE.md

Convenciones para trabajar con Claude Code en este repositorio.

## Contexto del proyecto

Estamos participando en el **Claude Impact Lab · Longevidad 2026** (Santiago, 5–6 de agosto de 2026), en la **Línea 03 — Continuidad y Medicina de Precisión**.

**Tesis del proyecto:**
> Si el paciente diagnosticado como crónico se atendiera como corresponde —asistiendo a sus controles y con acompañamiento— se descompensaría menos y no saturaría el sistema de salud.

**Qué construimos:** un sistema de acompañamiento que se activa en el momento del diagnóstico crónico y sostiene la continuidad asistencial hasta el control, detectando señales tempranas de descompensación y escalándolas al equipo clínico.

**Alcance del MVP:** diabetes mellitus tipo 2 e hipertensión arterial. Ambas están cubiertas por GES y gestionadas bajo el Programa de Salud Cardiovascular (PSCV) del MINSAL.

**Alcance objetivo:** las **9** condiciones que el PSCV registra en el formulario REM-P4 (las 2 anteriores más insuficiencia cardiaca, dislipidemia, antecedente de IAM, de ACV, tabaquismo ≥ 55 años, otras ECV y enfermedad renal crónica). Están declaradas en `apps/app-web/src/lib/condiciones.ts` → `CATALOGO_PSCV`.

> ✅ Verificado el 5 de agosto de 2026 contra el **Manual REM 2026 Serie P del DEIS**, REM-P4 Sección A, pp. 77-78. **Son nueve, no ocho** — faltaba insuficiencia cardiaca. Y ERC va **sin "etapas 1 a 5"**: el manual no lo especifica ahí. Cifras y fuentes en [docs/cifras-pscv.md](docs/cifras-pscv.md).

> Una condición pasa a `activa: true` **solo** cuando sus 5 bloques de cuidados están escritos y con fuente citada. No se activa antes: el tipo `Condicion` está diseñado para que el compilador lo impida. Mostrar contenido genérico para una patología es exactamente lo que prohíbe la regla dura 4.

**Las dos apps del repo.** No es un workspace npm: cada una instala y corre por separado, y comparten `tokens.css` por copia.

| App | Puerto | Qué es | Datos |
|---|---|---|---|
| `apps/app-web` | 4321 | La web del diagnóstico: landing, menú de 3, chat con Claude, apoyos y cuidados. | **No pide nada.** Sin login, sin formulario, sin `<input>`. |
| `apps/app-gecko` | 4322 | La web de acompañamiento continuo: correo, código y perfil. Registro **mock declarado en pantalla**. | Pide un correo. Solo `sessionStorage`, campo precargado con uno sintético. |

> Que app-gecko esté separada es la decisión que permite que app-web siga prometiendo «no pedimos tu nombre ni tu RUT, nunca». Si algún día app-web pide un dato, esa promesa se rompe y con ella la restricción 1 del brief de diseño.

Cómo levantarlas está en [README.md](README.md#instalación-y-ejecución). El detalle del proyecto está en el mismo README, y la arquitectura de agentes en [AGENTS.md](AGENTS.md).

---

## Reglas duras (no negociables)

Estas reglas provienen de las bases del Lab y son **causal de descalificación**. Aplícalas sin excepción y detente a preguntar si una tarea las cruza.

### 1. Claude es el motor principal
Todo razonamiento del producto pasa por la API de Claude. No introducir otro proveedor de LLM como motor. El uso debe ser verificable en la consola de Anthropic.

### 2. Cero PII
- Nunca commitear, generar ni procesar datos personales identificables de pacientes.
- Solo datos **anonimizados, agregados o sintéticos**.
- Prohibido cualquier código o prompt cuyo efecto sea re-identificar registros.
- Si un dataset trae identificadores, se anonimiza antes de tocarlo — no se "usa por ahora y se limpia después".

### 3. El sistema no diagnostica
- El flujo **parte de un diagnóstico ya emitido por un profesional**.
- No generar código, prompts ni copy que emita, sugiera o insinúe un diagnóstico al paciente.
- No prescribir, ajustar ni suspender tratamiento farmacológico.
- Todo output clínico es **asistencia al profesional**, nunca decisión autónoma.

### 4. Ninguna afirmación clínica sin fuente
- Cada cifra epidemiológica, umbral clínico, meta terapéutica o frecuencia de control debe citar su fuente (guía GES, Orientación Técnica PSCV, ENS, DEIS, FONASA).
- Si no encuentras la fuente, **márcalo como pendiente de verificar** en vez de escribir el número. No inventes valores plausibles.
- Esto aplica también a lo que escribas en documentación y en el pitch.

### 5. Ventana de construcción
Todo el código del proyecto se construye entre el **3 y el 6 de agosto de 2026**.

---

## Marco legal aplicable

- **Ley 19.628** — protección de datos personales (vigente hasta dic. 2026)
- **Ley 21.719** — nueva protección de datos (vigencia 1 dic. 2026; agencia fiscalizadora y sanciones)
- **Ley 20.584** — derechos del paciente y reserva de la ficha clínica

Diseñar con *privacy by design* desde el prototipo, no como capa posterior.

---

## Cómo trabajar en este repo

### Idioma
- Documentación, comentarios, mensajes de commit y comunicación: **español**.
- Nombres de variables, funciones y archivos: inglés (convención de código).

### Commits
- Formato: `tipo: descripción en español` (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`).
- **No agregar co-autores.**
- Commits pequeños y frecuentes — es una hackatón de 2 días, el historial importa para demostrar la ventana de construcción.

### Prompts y system prompts
- Los system prompts viven versionados en el repo, no hardcodeados en medio de la lógica.
- El **system prompt principal es un entregable obligatorio** del Lab. Mantenerlo identificable y limpio.

### Ritmo de hackatón
- Priorizar **demo funcional en vivo** por sobre cobertura de features. La rúbrica evalúa que funcione, no que esté completo.
- Antes de agregar una feature, preguntar: ¿aparece en el video de 3–5 minutos?
- El equipo debe poder explicar todo lo construido ante el jurado. Si generas algo que el equipo no entendería, explícalo en el PR o en la documentación.

---

## Definición de listo para el pitch

Una funcionalidad está lista cuando:

1. Corre en vivo sin pasos manuales ocultos.
2. Usa Claude de forma verificable.
3. No expone PII en ninguna pantalla ni log.
4. Toda afirmación clínica que muestra tiene fuente citada.
5. Alguien del equipo puede explicar en 30 segundos cómo funciona por dentro.

---

## Entregables del Lab (checklist vivo)

**Obligatorios:**
- [ ] Ficha de impacto
- [ ] Video demo 3–5 min
- [ ] Screenshot de consola Claude
- [ ] System prompt principal

**Bonus:**
- [x] Repositorio público
- [ ] Schema de tools
- [ ] Declaración de herramientas Anthropic (MCP, Agent SDK, Extended Thinking, Files API)
