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

test('ilustraciones del catálogo tienen dimensiones', () => {
  for (const nombre of ['index.html', 'onepage.html']) {
    const svgs = leerPagina(nombre).match(/<svg viewBox="0 0 240 180"[^>]*>/g) ?? [];
    assert.equal(svgs.length, 3, `${nombre} debe tener tres ilustraciones`);
    for (const svg of svgs) {
      assert.match(svg, /width="240"/);
      assert.match(svg, /height="180"/);
    }
  }
  assert.match(leerPagina('styles.css'), /\.product__art svg \{ width: 100%; height: auto; \}/);
});

test('detalles finales de la guía de interfaz', () => {
  const css = leerPagina('styles.css');
  assert.match(css, /section\[id\] \{ scroll-margin-top: 6rem; \}/);
  assert.match(css, /overscroll-behavior: contain/);
  assert.match(css, /touch-action: manipulation/);

  for (const nombre of ['onepage.html', 'contacto.html']) {
    const html = leerPagina(nombre);
    assert.match(html, /primerCampo\.focus\(\)/, `${nombre} debe enfocar el primer error`);
    assert.match(html, /id="nombre"[^>]*autocomplete="name"/);
    assert.match(html, /type="email"[^>]*spellcheck="false"|spellcheck="false"[^>]*type="email"/);
  }
});

test('color de tema y logo siguen el morado eléctrico', () => {
  for (const nombre of ['index.html', 'onepage.html', 'acerca.html', 'contacto.html']) {
    assert.match(leerPagina(nombre), /<meta name="theme-color" content="#1A0B2E"\s*\/?>/, nombre);
  }
  const logo = leerPagina('logo-gatito.svg');
  assert.match(logo, /#A855F7/);
  assert.match(logo, /#E879F9/);
  assert.doesNotMatch(logo, /#F3F0E8/);
});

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
