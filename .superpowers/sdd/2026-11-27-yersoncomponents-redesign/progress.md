# SDD ledger — plan: docs/superpowers/plans/2026-11-27-yersoncomponents-redesign.md

Spec read: docs/superpowers/specs/2026-11-27-yersoncomponents-redesign-design.md
Entorno: sin repositorio git. No hay commits ni BASE; este archivo es el registro de progreso.

Pre-flight: Task 1 produce `styles.css` con `--paper`, `--ink`, `--accent`; Task 2 lo consume enlazándolo — alineado.
Pre-flight: Task 2 produce `assertPaginaBase(html)`; Tasks 3 y 4 lo consumen — alineado.
Pre-flight: Tasks 2-4 conservan los IDs del DOM que Task 5 consume en `main.js` — alineado.
Pre-flight: Task 1 produce los tokens que Task 6 documenta en la skill — alineado.
Ruling: No se crea worktree ni se hacen commits — el directorio de trabajo no es un repo git y crear uno cambiaría el entorno del usuario; coste: no hay rollback por commit, solo el estado de los archivos.
Task 1: complete (tests: node --test tests → 4/4 PASS; RED por ENOENT de styles.css, GREEN tras crear styles.css).
Task 2: complete (tests: node --test tests → 5/5 PASS; RED por CSS externo y marca anterior, GREEN tras reescribir index.html).
Task 2: Ruling: el test exige `<link rel="stylesheet" href="styles.css">` sin barra final; ajusté el HTML a esa forma en vez de relajar el test — coste: ninguno, es sintaxis HTML válida.
Task 3: complete (tests: node --test tests → 6/6 PASS; RED por CSS externo y marca anterior, GREEN tras reescribir onepage.html con las cinco anclas y los tres handlers inline).
Task 3: Ruling: `main.js` aún usa clases Tailwind en el menú y el modal; temporalmente el menú no se abre en las páginas terminadas. Se corrige en Task 5 como exige el plan — coste: navegación móvil no funcional hasta Task 5.
Task 4: complete (tests: node --test tests → 8/8 PASS; RED por CSS externo y marca anterior en ambas páginas, GREEN tras reescribirlas).
Task 5: complete (tests: node --test tests → 11/11 PASS; RED en clave de almacenamiento y accesibilidad, GREEN tras reescribir main.js y logo-gatito.svg; 11 funciones conservadas).
Task 5: Ruling: el test del plan exigía la cadena literal `role="status"` en el código; el rol accesible se aplica con `setAttribute('role', 'status')`. Cambié la aserción a la llamada real y amplié el fake del DOM con `setAttribute`, porque comprobar la forma del texto no comprobaba el comportamiento — coste: ninguno, el rol sigue siendo `status` en el DOM.
Task 6: complete (tests: node --test tests → 12/12 PASS; RED por ENOENT de la skill, GREEN tras crear ~/.opencode/skills/ui-ux-designer/SKILL.md; skill registrada por el harness).
Task 7: complete (tests: node --test tests → 16/16 PASS). Final RED con 3 fallos (foco del modal, trampa de Tab, SVG sin dimensiones) y un segundo RED con 1 fallo (detalles de la guía); GREEN tras corregir main.js, index.html, onepage.html, contacto.html y styles.css.
Task 7: Ruling: el test de trampa de Tab falló porque el handler se registra dentro de `DOMContentLoaded` y el fake del DOM no lo disparaba. Ajusté el fake para capturar y ejecutar `DOMContentLoaded`, en vez de mover el registro del listener — coste: ninguno, el código sigue registrando eventos cuando el DOM está listo.
Task 7: Ruling: la autorevisión con `web-design-guidelines` encontró 5 detalles sin cobertura en el plan (scroll-margin-top, overscroll-behavior, touch-action, autocomplete/spellcheck y foco al primer error). Añadí tests RED y los corregí en todas las páginas afectadas — coste: ninguno, todos los tests siguen en verde.
Task 7: Ruling: el toast se creaba en el mismo momento en que recibía texto, por lo que un lector de pantalla podía no anunciarlo. Se crea vacío en `DOMContentLoaded` con `role="status"` y `aria-live="polite"` — coste: ninguno.
Final: Ruling: el subagente reviewer con agente `code-reviewer` falló con `Model unavailable: anthropic/claude-sonnet-4-20250514`; el reintento con `general` falló con `Model unavailable: anthropic/claude-haiku-4-5-20250929`. No hay modelo de subagente disponible: la revisión final es autorevisión del autor, más débil que una revisión fresca — coste: posible pérdida de hallazgos que otro contexto sí vería.
Final review: self-review (no subagent tool).
Deferred: verificación visual con playwright-cli no ejecutada: `npx --no-install playwright-cli` responde `npm error could not determine executable to run`. La skill prohíbe instalar dependencias; el usuario debe ejecutar `npm install --save-dev --save-exact @playwright/cli@0.1.22` y luego repetir capturas en `.design-checks/`. Coste: sin comprobación de píxeles ni consola en navegador real.
Deferred: sin commit ni tag porque YoD no es repositorio git.
Remaining https://: namespace XML de logo-gatito.svg y enlaces reales de WhatsApp (no recursos cargados); no infringen la regla de assets locales.

## Capa «más vida» — morado eléctrico

Ruling: el usuario cambió la dirección aprobada después de ver mockups en el navegador local: eligió la opción B (neón nocturno) en morado y, entre tres variantes, «morado eléctrico», con tipografía suave. Se registra como apéndice del spec existente, no como sustitución silenciosa; coste: se recupera el neón que el brief original descartaba.
Ruling: no se escribió un plan separado ni un design doc nuevo porque el usuario cerró la decisión con «y ya»; la capa toca los mismos archivos y conserva los mismos contratos. Coste: menor rastro de planeación, compensado con el apéndice del spec y este ledger.
Red: 5 fallos al cambiar el contrato de tests (tokens, tipografía, movimiento, tema/logo, skill). GREEN: 19/19 PASS tras CSS, páginas, logo, skill y dos detalles de test (meta con `/>` y SVG con color viejo).
Ruling: el regex del test de `theme-color` no aceptaba el cierre `/>` usado en el HTML. Se amplió el regex en vez de quitar el cierre válido — coste: ninguno.
Ruling: quedaban dos `fill="rgba(196,85,42,0.12)"` en SVG inline de `index.html` y `onepage.html`; se cambiaron a violeta. Coste: ninguno.
Verificación: `node --test tests` → 19/19 PASS. playwright-cli 0.1.22 disponible; capturas en `.design-checks/` (escritorio, móvil, reduced motion); consola 0 errores en index, onepage y contacto; 4 peticiones, todas a 127.0.0.1; sin desbordamiento horizontal a 390 px.
Deferred: el modelo no puede inspeccionar visualmente las PNG; la elección visual la hizo el usuario sobre los mockups en el navegador. Sin commit ni tag: YoD no es repositorio git.
