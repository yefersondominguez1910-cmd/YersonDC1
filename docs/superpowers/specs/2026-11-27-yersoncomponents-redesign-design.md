# YersonComponents — rediseño visual

Fecha: 2026-11-27

## Brief

- **Surface:** rediseño visual de `index.html`, `onepage.html`, `acerca.html`, `contacto.html`, `main.js` y el logo SVG.
- **Audiencia y objetivo:** personas que arman o mejoran su PC; deben entender rápido qué vendo y pasar al formulario de cotización o WhatsApp.
- **Modo:** `redesign-overhaul`. No cambiar: nombres de archivos ni URLs, etiquetas de navegación, IDs de formularios, funciones del carrito ni el logo del gato.
- **Inputs:** los seis archivos existentes y la plantilla de prompt aportada por el usuario (solo su estructura de secciones). Sin imágenes ni fuentes nuevas.
- **Restricciones:** HTML/CSS/JS estático, sin CDN ni peticiones externas, WCAG AA, `prefers-reduced-motion`, sin dependencias nuevas.

## Intención

El usuario pidió una dirección visual propia y específicamente «no cosas genéricas de IA». El sitio actual tiene los marcadores típicos: morado/fucsia con glow, degradados en texto, tarjetas `rounded-xl`, iconos Lucide, fotos de Unsplash, tres columnas iguales y toasts con emoji. La plantilla de ejemplo también los tiene. El rediseño debe parecer una ficha técnica de taller de hardware, no una landing de plantilla.

## Objetivos

- Marca **YersonComponents** en títulos, navegación, textos y claves de almacenamiento.
- Sistema visual propio: papel cálido, tinta, un solo acento, tipografía con carácter, retícula asimétrica y cero recursos externos.
- Conservar carrito persistente, menú móvil, formularios, validación y flujo de cotización.
- Dejar una skill local `ui-ux-designer` reutilizable, creada sin descargar nada.

## No objetivos

- Migrar a React: la plantilla lo sugiere, pero el proyecto es estático y la migración sería otro trabajo.
- Backend, pagos, stock real ni analítica.
- Páginas legales nuevas: solo enlaces a destinos existentes; quitar redes sociales falsas (`href="#"`).

## Anti-objetivos

- Morado/fucsia, neón, degradados de texto, `shadow-sm` genérico, Lucide, Unsplash, emoji en confirmaciones, cupón «10% OFF», tres tarjetas idénticas y `py-16 px-6` aplicado por receta.

## Restricciones

- Sin hotlinks: fuentes del sistema, CSS local, SVG inline, textura hecha en CSS.
- Accesibilidad: contraste AA, foco visible, skip link, etiquetas de formulario, errores en línea, `aria-expanded` en el menú y `role="status"` en avisos.
- Sin build: los archivos se abren directamente en el navegador.
- Cambios por capas y revisables; cada página se verifica después de tocarla.

## Approaches considerados

**A. Ficha técnica de taller (elegido).** Papel cálido `#F3F0E8`, tinta `#1B1A17`, un único acento naranja quemado `#C4552A`. Titulares en serif del sistema (`Iowan Old Style`/`Palatino`/`Georgia`) con tracking negativo, cuerpo en sans del sistema, códigos y precios en mono con `tabular-nums`. Retícula de 12 columnas con desalineación deliberada, reglas de 1px, radios de 2–4px, grano sutil. El gato se redibuja en tinta + acento. Diferente, legible y sin dependencias.

**B. Brutalismo industrial.** Blanco roto, negro y amarillo señal, todo en mono, bloques duros y sin radios. Más memorables, pero corre el riesgo de parecer un dashboard plantilla y de cansar en textos largos.

**C. Editorial nocturno.** Fondo carbón tinto con acento cobre. Conserva parte de la identidad neón actual y encaja con el gato, pero mantiene la oscuridad que el usuario quiere dejar atrás y no rompe suficiente con lo anterior.

**Elección: A.** Es la que más se aleja del patrón de IA sin volverse ilegible ni exigir assets externos; además permite que el catálogo se lea como una ficha de componentes.

## Decisiones del diseñador (corregibles)

- Se conservan archivos, URLs, etiquetas de nav y IDs. Solo cambia la marca visible y la clave `tinkypc_carrito` → `yersoncomponents_carrito`.
- Se retiran Tailwind CDN y Lucide; se crea `styles.css` con tokens en `:root` y glifos SVG propios de trazo 1.5px.
- Las fotos de hardware se sustituyen por ilustraciones SVG locales con proporción fija y `alt` descriptivo.
- La fila de tres tarjetas se sustituye por tres fichas numeradas en zig-zag; el formulario del hero pasa a «recibir checklist de compatibilidad» con confirmación en texto plano.
- Los avisos dejan de usar emoji y usan `role="status"`; el menú móvil expone `aria-expanded`.
- Decisión de contraste: el acento `#C4552A` se usa en titulares grandes, bordes, iconos y estados (≥3:1); el texto normal va en tinta `#1B1A17` sobre papel (≥4.5:1).
- La skill `ui-ux-designer` se crea en `C:\Users\Yeferson\.opencode\skills\ui-ux-designer\SKILL.md` con estos tokens y una checklist de revisión; no se instala nada de internet.

## Pendiente para la implementación

1. Tokens y `styles.css`, luego header/footer compartidos.
2. `index.html` y `onepage.html`, después `acerca.html` y `contacto.html`.
3. `main.js` y el logo SVG con la nueva paleta.
4. Skill local `ui-ux-designer`.
5. Revisión estática y verificación local; si Playwright no está disponible, declararlo.

## Apéndice — capa «más vida» (2026-11-27)

El usuario pidió después más color, más animaciones y una tipografía más amigable. Se mostraron tres direcciones en el navegador local; eligió la **B (neón nocturno)** pero en morado, y entre tres variantes eligió **morado eléctrico**. Este apéndice sustituye la elección A de arriba; el resto de restricciones (archivos, URLs, IDs, funciones, sin recursos externos, AA y reduced motion) se mantiene.

### Tokens vigentes

```css
--bg: #1A0B2E;        --surface: #241038;
--text: #FFF4FF;      --muted: #C9B8E8;
--primary: #A855F7;   --secondary: #E879F9;
--deep: #7C3AED;
```

- Tipografía: `Candara` → `Trebuchet MS` → `Segoe UI` → system para titulares y cuerpo. Todas están instaladas localmente; no se descarga nada.
- Datos y precios siguen en mono con `tabular-nums`.
- Movimiento: entrada escalonada (`yc-enter`) en hero y ficha, y glow pulsante (`yc-glow`) en el botón principal del hero. `@media (prefers-reduced-motion: reduce)` anula todo.
- Contraste medido: texto `#FFF4FF` sobre fondo 17.36:1; muted 10.17:1; violeta `#A855F7` sobre fondo 4.69:1; texto oscuro del fondo sobre el violeta 4.69:1. El violeta profundo `#7C3AED` queda para bordes e iconos (3.26:1).
- El logo del gato conserva su forma y cambia a superficie violeta con trazo orquídea y detalles violeta/lavanda.
- Los tests `diseno.test.mjs`, `paginas.test.mjs` y `skill.test.mjs` se actualizan al nuevo contrato; la skill local pasa a documentar la dirección morada.

### Trade-off asumido

Se recupera deliberadamente el neón que el brief original descartaba por «genérico». Se evita la plantilla mediante glow contenido, reglas finas, retícula asimétrica existente y tipografía redonda en vez de gradientes de texto o tarjetas `rounded-xl`. Coste: la estética ya no es «ficha técnica de papel»; beneficio: responde al pedido explícito del usuario.
