# YersonComponents Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rediseñar las páginas estáticas existentes con una identidad propia «ficha técnica de taller», renombrar la marca a YersonComponents y dejar una skill local `ui-ux-designer`, sin recursos externos ni dependencias.

**Architecture:** Se mantiene HTML estático con un único `styles.css` local que concentra los tokens; el header, el footer y el modal se duplican en cada página porque no hay motor de plantillas. `main.js` conserva sus funciones y su interfaz DOM, cambiando solo la clave de almacenamiento, los avisos y el estado accesible del menú.

**Tech Stack:** HTML5 semántico, CSS vanilla, JavaScript vanilla, SVG inline, Node 20 (`node:test`) para verificación. Sin build ni dependencias.

**Spec:** `docs/superpowers/specs/2026-11-27-yersoncomponents-redesign-design.md`

## Global Constraints

- Paleta exacta: papel `#F3F0E8`, tinta `#1B1A17`, acento `#C4552A`. Un solo acento; sin morado, fucsia, neón ni degradados en texto.
- Contraste AA: texto normal en tinta sobre papel (≥4.5:1); el acento se reserva para titulares grandes, bordes, iconos y estados (≥3:1), nunca para párrafos pequeños.
- Tipografía: titulares `Iowan Old Style`, `Palatino Linotype`, `Georgia`, serif; cuerpo `system-ui`, `-apple-system`, `Segoe UI`, sans-serif; datos `ui-monospace`, `Cascadia Code`, `Consolas`, monospace con `font-variant-numeric: tabular-nums`.
- Radios de 2px a 4px; reglas de 1px; sin `rounded-xl` ni `shadow-sm` de plantilla.
- Marca visible: `YersonComponents`. Clave de almacenamiento: `yersoncomponents_carrito`.
- Conservar nombres de archivo, URLs, etiquetas de navegación, IDs del DOM y funciones de `main.js` (`cargarCarrito`, `guardarCarrito`, `agregarAlCarrito`, `eliminarItem`, `vaciarCarrito`, `calcularTotal`, `actualizarVistaCarrito`, `abrirCarrito`, `cerrarCarrito`, `toggleMenuMovil`, `mostrarToast`).
- IDs que no cambian: `menu-movil`, `icono-menu-abrir`, `icono-menu-cerrar`, `modal-carrito`, `lista-carrito`, `total-carrito`, `contador-carrito-badge`, `banner-carrito-contacto`, `banner-cant-items`, `banner-total-items`, `formulario-contacto`, `nombre`, `correo`, `asunto`, `mensaje`, `confirmacion-envio`, `mensaje-vip`, `correo-cupon`.
- Sin peticiones externas en assets: ni `cdn.tailwindcss.com`, `unpkg.com`, `fonts.googleapis.com` ni `images.unsplash.com`. Los enlaces de navegación a `wa.me` y `mailto:` se conservan.
- Accesibilidad: skip link, `:focus-visible`, `aria-expanded` en el botón del menú, `role="status"` en avisos, `role="alert"` en errores de formulario, `alt` descriptivo, `@media (prefers-reduced-motion: reduce)`.
- Sin emoji en mensajes ni copias de «Elevate», «Seamless», «Next-Gen», «Cupón 10% OFF».
- No hay repositorio git en `C:\Users\Yeferson\Desktop\YoD`: no se hacen commits. Cada tarea termina con su verificación.

## Review Focus

- **Assets externos que se cuelan de nuevo:** ningún `<script src>`, `<link href>` ni `<img src>` con `http://`, `https://` o `//`. Cada tarea de página incluye la comprobación en su test.
- **Restos de marca anterior:** ningún `TinkyPC` ni `tinkypc_carrito` en HTML o JS; verificado en las tareas 2 a 5.
- **Carrito con items repetidos, vacío y tras vaciar:** `agregarAlCarrito` duplica, `calcularTotal` suma y `vaciarCarrito` deja el total en 0; verificado en el test de la tarea 5.
- **Formularios sin validación visible:** `type="email"`, `required` y un nodo `role="alert"` por campo; verificado en las tareas 3 y 4.
- **Navegación por teclado y movimiento reducido:** skip link con `href="#contenido"`, `:focus-visible` y la media query de reduced motion; verificados en las tareas 1 y 2.

---

### Task 1: Cimientos y tokens

**Files:**
- Create: `styles.css`
- Create: `tests/diseno.test.mjs`

**Interfaces:**
- Produces: variables `--paper`, `--ink`, `--accent` y estilos base que las páginas enlazarán como `<link rel="stylesheet" href="styles.css">`.

- [ ] **Step 1: Write the failing test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('styles.css', 'utf8');

test('tokens exactos de la ficha técnica', () => {
  assert.match(css, /--paper:\s*#F3F0E8/);
  assert.match(css, /--ink:\s*#1B1A17/);
  assert.match(css, /--accent:\s*#C4552A/);
});

test('sin fuentes ni estilos externos', () => {
  assert.doesNotMatch(css, /@import\s+url/i);
  assert.doesNotMatch(css, /fonts\.googleapis/i);
});

test('accesibilidad base', () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test('contraste AA de la paleta', () => {
  const papel = luminancia('#F3F0E8');
  const tinta = luminancia('#1B1A17');
  const acento = luminancia('#C4552A');
  assert.ok((papel + 0.05) / (tinta + 0.05) >= 4.5);
  assert.ok((papel + 0.05) / (acento + 0.05) >= 3);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests`
Expected: FAIL con `ENOENT: no such file or directory, open 'styles.css'`

- [ ] **Step 3: Implement `styles.css`**

Definir `:root` con los tres tokens exactos; reset mínimo; `body` con papel, tinta y tipografía del sistema; clases para retícula de 12 columnas, reglas de 1px, radios de 2–4px, grano sutil en CSS, `:focus-visible` con contorno del acento y `@media (prefers-reduced-motion: reduce)` que anule transiciones. No usar `@import` ni URLs externas.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests`
Expected: PASS

- [ ] **Step 5: Commit**

Sin repositorio git: omitir. Verificar que `styles.css` existe y termina con los tokens correctos.

---

### Task 2: Rediseño de `index.html`

**Files:**
- Modify: `index.html`
- Create: `tests/paginas.test.mjs`

**Interfaces:**
- Consumes: `styles.css` de la tarea 1.
- Produces: helper `leerPagina(nombre)` y `assertPaginaBase(html)` en el test, reutilizados por las tareas 3 y 4.

- [ ] **Step 1: Write the failing test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

export const leerPagina = (nombre) => readFileSync(nombre, 'utf8');

export function assertPaginaBase(html) {
  assert.match(html, /<link rel="stylesheet" href="styles\.css">/);
  assert.match(html, /YersonComponents/);
  assert.doesNotMatch(html, /TinkyPC/i);
  assert.doesNotMatch(html, /<(?:script|img|link)[^>]+(?:src|href)="(?:https?:)?\/\//i);
  assert.doesNotMatch(html, /\brounded-xl\b|\bshadow-sm\b|\bdata-lucide\b|\bneon-glow\b/);
  assert.match(html, /href="#contenido"/);
  assert.match(html, /<main id="contenido"/);
}

test('index cumple la base visual', () => assertPaginaBase(leerPagina('index.html')));
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests`
Expected: FAIL en `index cumple la base visual`

- [ ] **Step 3: Rewrite `index.html`**

Mantener secciones: navbar, hero, ventajas, catálogo, modal de carrito y footer. Sustituir Tailwind por `styles.css`; logo textual `YersonComponents` con marca cuadriculada; nav con `Componentes`, `Catálogo`, `Acerca de mí`, `Contacto`; botón de carrito con `contador-carrito-badge`; menú móvil con `aria-expanded`. Hero con título serif, subtítulo de dos líneas, formulario `correo-cupon` con etiqueta y `role="alert"`, y confirmación en `mensaje-vip` sin emoji. Ventajas como tres fichas numeradas en zig-zag, no tres tarjetas iguales. Catálogo con tres ilustraciones SVG locales de GPU, RAM y SSD con `alt` descriptivo, precios en mono y botones que llaman a `agregarAlCarrito` con los nombres y precios existentes. Footer de tres columnas sin enlaces falsos.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests`
Expected: PASS

- [ ] **Step 5: Commit**

Sin repositorio git: omitir. Revisar que el carrito siga teniendo `modal-carrito`, `lista-carrito` y `total-carrito`.

---

### Task 3: Rediseño de `onepage.html` y su formulario

**Files:**
- Modify: `onepage.html`
- Modify: `tests/paginas.test.mjs`

**Interfaces:**
- Consumes: `assertPaginaBase(html)` de la tarea 2.
- Produces: ninguna interfaz nueva; las mismas funciones inline `suscribirOferta`, `enviarConsulta` y `enviarPorWhatsApp`.

- [ ] **Step 1: Write the failing test**

Añadir a `tests/paginas.test.mjs`:

```js
test('onepage cumple la base y conserva sus anclas', () => {
  const html = leerPagina('onepage.html');
  assertPaginaBase(html);
  for (const id of ['hero', 'ventajas', 'catalogo', 'acerca', 'contacto']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const id of ['nombre', 'correo', 'asunto', 'mensaje', 'confirmacion-envio']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /id="correo"[^>]*type="email"|type="email"[^>]*id="correo"/);
  assert.match(html, /<label[^>]+for="correo"/);
  assert.match(html, /role="alert"/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests`
Expected: FAIL en `onepage cumple la base y conserva sus anclas`

- [ ] **Step 3: Rewrite `onepage.html`**

Aplicar el mismo sistema visual que `index.html`, con las cinco anclas intactas. El formulario de contacto conserva `formulario-contacto`, los cuatro IDs de campo y `confirmacion-envio`; añadir `required`, `type="email"` y un `role="alert"` oculto que se muestre con el mensaje de error. `enviarPorWhatsApp` mantiene el enlace `wa.me`. Quitar el banner de cupón genérico y usar texto de checklist de compatibilidad.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests`
Expected: PASS

- [ ] **Step 5: Commit**

Sin repositorio git: omitir. Verificar que los cinco enlaces del nav siguen apuntando a sus anclas.

---

### Task 4: Rediseño de `acerca.html` y `contacto.html`

**Files:**
- Modify: `acerca.html`
- Modify: `contacto.html`
- Modify: `tests/paginas.test.mjs`

**Interfaces:**
- Consumes: `assertPaginaBase(html)` de la tarea 2.
- Produces: ninguna interfaz nueva.

- [ ] **Step 1: Write the failing test**

Añadir a `tests/paginas.test.mjs`:

```js
test('acerca cumple la base', () => assertPaginaBase(leerPagina('acerca.html')));

test('contacto cumple la base y valida el formulario', () => {
  const html = leerPagina('contacto.html');
  assertPaginaBase(html);
  for (const id of ['formulario-contacto', 'nombre', 'correo', 'asunto', 'mensaje',
    'confirmacion-envio', 'banner-carrito-contacto', 'banner-cant-items', 'banner-total-items']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /type="email"/);
  assert.match(html, /required/);
  assert.match(html, /role="alert"/);
  assert.match(html, /href="mailto:ventas@yersoncomponents\.com"/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests`
Expected: FAIL en los dos tests nuevos

- [ ] **Step 3: Rewrite ambas páginas**

`acerca.html`: misma retícula, texto real sobre selección de piezas y tres filas de compromiso en zig-zag; conservar navegación y CTA hacia `contacto.html`. `contacto.html`: dos columnas asimétricas, datos de contacto con correo `ventas@yersoncomponents.com`, WhatsApp existente y horario; formulario con los mismos IDs, `required`, `type="email"`, `role="alert"` y confirmación sin emoji. Mantener el banner del carrito y sus tres IDs.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests`
Expected: PASS

- [ ] **Step 5: Commit**

Sin repositorio git: omitir. Verificar los enlaces de ida y vuelta entre `acerca.html`, `contacto.html` e `index.html`.

---

### Task 5: `main.js` y logo

**Files:**
- Modify: `main.js`
- Modify: `logo-gatito.svg`
- Create: `tests/carrito.test.mjs`

**Interfaces:**
- Consumes: IDs del DOM enumerados en Global Constraints.
- Produces: las mismas once funciones globales, con `yersoncomponents_carrito` como clave y `aria-expanded` sincronizado con el menú.

- [ ] **Step 1: Write the failing test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const codigo = readFileSync('main.js', 'utf8');

function cargarMain() {
  const store = new Map();
  const fake = () => ({
    textContent: '', value: '', innerHTML: '', className: '',
    classList: { add() {}, remove() {}, contains: () => false },
    addEventListener() {}, appendChild() {},
  });
  const ctx = {
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    document: {
      querySelectorAll: () => [],
      getElementById: () => null,
      createElement: fake,
      body: { appendChild() {} },
      addEventListener() {},
    },
    window: { addEventListener() {}, lucide: null },
    console: { error() {} },
    setTimeout: () => 0,
  };
  vm.createContext(ctx);
  vm.runInContext(codigo, ctx);
  return { ctx, store };
}

test('guarda bajo la clave YersonComponents', () => {
  const { ctx, store } = cargarMain();
  ctx.agregarAlCarrito('RTX 4070 Super 12GB OC', 589);
  assert.ok(store.has('yersoncomponents_carrito'));
  assert.equal(store.has('tinkypc_carrito'), false);
});

test('suma items repetidos y vacía el carrito', () => {
  const { ctx } = cargarMain();
  ctx.agregarAlCarrito('Kit DDR5 32GB', 124);
  ctx.agregarAlCarrito('Kit DDR5 32GB', 124);
  assert.equal(ctx.calcularTotal(), 248);
  ctx.vaciarCarrito();
  assert.equal(ctx.calcularTotal(), 0);
});

test('avisos sin emoji y menú con estado accesible', () => {
  assert.doesNotMatch(codigo, /[\u{1F300}-\u{1FAFF}]/u);
  assert.match(codigo, /setAttribute\('aria-expanded'/);
  assert.match(codigo, /role="status"/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests`
Expected: FAIL en los tres tests nuevos

- [ ] **Step 3: Modify `main.js`**

Cambiar `tinkypc_carrito` por `yersoncomponents_carrito`. En `toggleMenuMovil`, llamar `setAttribute('aria-expanded', ...)` sobre el botón que tenga `aria-controls="menu-movil"` (buscarlo con `querySelector`). En `mostrarToast`, crear el nodo con `role="status"` y texto plano sin emoji. No cambiar firmas ni el orden de las funciones.

- [ ] **Step 4: Modify `logo-gatito.svg`**

Redibujar el gato existente usando solo tinta `#1B1A17`, papel `#F3F0E8` y acento `#C4552A`, con trazo uniforme y sin filtros de neón. Mantener `viewBox="0 0 200 200"`.

- [ ] **Step 5: Run test to verify it passes**

Run: `node --test tests`
Expected: PASS

- [ ] **Step 6: Commit**

Sin repositorio git: omitir. Verificar que las once funciones siguen definidas.

---

### Task 6: Skill local `ui-ux-designer`

**Files:**
- Create: `C:\Users\Yeferson\.opencode\skills\ui-ux-designer\SKILL.md`
- Create: `tests/skill.test.mjs`

**Interfaces:**
- Produces: skill local con frontmatter `name: ui-ux-designer` y `description`, tokens de la tarea 1 y checklist de revisión.

- [ ] **Step 1: Write the failing test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const ruta = 'C:/Users/Yeferson/.opencode/skills/ui-ux-designer/SKILL.md';
const skill = readFileSync(ruta, 'utf8');

test('skill ui-ux-designer instalada localmente', () => {
  assert.match(skill, /^---\nname: ui-ux-designer\ndescription:/);
  assert.match(skill, /#F3F0E8/);
  assert.match(skill, /#1B1A17/);
  assert.match(skill, /#C4552A/);
  assert.match(skill, /Checklist/);
  assert.match(skill, /prefers-reduced-motion/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests`
Expected: FAIL con `ENOENT` para la skill

- [ ] **Step 3: Create la skill**

Escribir `SKILL.md` con frontmatter válido, los tres tokens, las reglas de tipografía y radios de la tarea 1, la checklist de revisión (assets locales, marca, carrito, formularios, teclado, reduced motion) y las instrucciones de uso. No descargar ni instalar nada.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests`
Expected: PASS

- [ ] **Step 5: Commit**

Sin repositorio git: omitir. Confirmar que la skill aparece en el directorio de skills local.

---

### Task 7: Revisión y verificación final

**Files:**
- Modify: ninguno, salvo correcciones que surjan de la revisión.

**Interfaces:**
- Consumes: todos los archivos anteriores.

- [ ] **Step 1: Ejecutar la suite completa**

Run: `node --test tests`
Expected: PASS, sin tests fallidos.

- [ ] **Step 2: Buscar restos de la estética anterior**

Run: `grep -RInE "TinkyPC|tinkypc_carrito|cdn\.tailwindcss|unpkg|fonts\.googleapis|images\.unsplash|data-lucide|neon-glow" --include="*.html" --include="*.js" --include="*.css" .`
Expected: sin resultados.

- [ ] **Step 3: Revisar la UI contra las guías web**

Cargar la skill `web-design-guidelines` y revisar los archivos modificados. Corregir los hallazgos reales para este stack; listar los que se dejen sin corregir y por qué.

- [ ] **Step 4: Verificación renderizada**

Si `@playwright/cli` está disponible en el proyecto, cargar `playwright-cli` y capturar cada página en ancho de escritorio y móvil, con esquema claro, oscuro y reduced motion; revisar consola y peticiones de red. Si no está disponible, declarar explícitamente que no se hizo verificación visual.

- [ ] **Step 5: Reportar**

Resumen breve: brief, dirección elegida, archivos cambiados, hallazgos corregidos o dejados, rutas de capturas si las hay y puntos abiertos.
