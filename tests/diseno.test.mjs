import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('styles.css', 'utf8');

test('tokens del morado eléctrico', () => {
  assert.match(css, /--bg:\s*#1A0B2E/);
  assert.match(css, /--surface:\s*#241038/);
  assert.match(css, /--text:\s*#FFF4FF/);
  assert.match(css, /--muted:\s*#C9B8E8/);
  assert.match(css, /--primary:\s*#A855F7/);
  assert.match(css, /--secondary:\s*#E879F9/);
  assert.match(css, /--deep:\s*#7C3AED/);
});

test('sin fuentes ni estilos externos', () => {
  assert.doesNotMatch(css, /@import\s+url/i);
  assert.doesNotMatch(css, /fonts\.googleapis/i);
});

test('tipografía suave y local', () => {
  assert.match(css, /--display:\s*Candara/);
  assert.match(css, /--sans:\s*Candara/);
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
});

test('movimiento presente y respetando reduced motion', () => {
  assert.match(css, /@keyframes/);
  assert.match(css, /animation:/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /box-shadow:[^;]*rgba\(168,\s*85,\s*247/);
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

function contraste(a, b) {
  return (Math.max(luminancia(a), luminancia(b)) + 0.05) /
    (Math.min(luminancia(a), luminancia(b)) + 0.05);
}

test('contraste AA de la paleta', () => {
  const bg = '#1A0B2E';
  assert.ok(contraste('#FFF4FF', bg) >= 4.5);
  assert.ok(contraste('#C9B8E8', bg) >= 4.5);
  assert.ok(contraste('#A855F7', bg) >= 4.5);
  assert.ok(contraste('#E879F9', bg) >= 4.5);
  assert.ok(contraste(bg, '#A855F7') >= 4.5, 'texto oscuro sobre botón primario');
  assert.ok(contraste('#7C3AED', bg) >= 3, 'acento profundo para bordes e iconos');
});
