import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const codigo = readFileSync('main.js', 'utf8');

function cargarMain(elementos = {}) {
  const store = new Map();
  const manejadores = {};
  const manejadoresDoc = {};
  const fake = () => ({
    textContent: '', value: '', innerHTML: '', className: '',
    classList: { add() {}, remove() {}, contains: () => false },
    setAttribute() {},
    addEventListener() {}, appendChild() {},
  });
  const ctx = {
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    document: {
      querySelectorAll: () => [],
      querySelector: () => fake(),
      getElementById: (id) => elementos[id] ?? null,
      createElement: fake,
      body: { appendChild() {} },
      addEventListener: (nombre, fn) => { manejadoresDoc[nombre] = fn; },
    },
    window: {
      addEventListener: (nombre, fn) => { manejadores[nombre] = fn; },
      lucide: null,
    },
    console: { error() {} },
    setTimeout: () => 0,
  };
  vm.createContext(ctx);
  vm.runInContext(codigo, ctx);
  if (manejadoresDoc.DOMContentLoaded) manejadoresDoc.DOMContentLoaded();
  return { ctx, store, manejadores };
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

test('el modal recibe el foco al abrirse y lo devuelve al cerrarse', () => {
  const cerrar = { focus() { foco = 'cerrar'; } };
  const origen = { focus() { foco = 'origen'; } };
  let foco = 'origen';
  const modal = {
    classList: { add() {}, remove() {}, contains: () => false },
    setAttribute() {},
    querySelector: () => cerrar,
    querySelectorAll: () => [],
    addEventListener() {},
  };
  const { ctx } = cargarMain({ 'modal-carrito': modal });
  ctx.document.activeElement = origen;

  ctx.abrirCarrito();
  assert.equal(foco, 'cerrar');
  ctx.cerrarCarrito();
  assert.equal(foco, 'origen');
});

test('Tab queda dentro del modal mientras está abierto', () => {
  const primero = { focus() { foco = 'primero'; } };
  const ultimo = { focus() { foco = 'ultimo'; } };
  let foco = 'ultimo';
  let prevenido = false;
  const modal = {
    classList: { add() {}, remove() {}, contains: () => false },
    setAttribute() {},
    querySelector: () => primero,
    querySelectorAll: () => [primero, ultimo],
    addEventListener() {},
  };
  const { ctx, manejadores } = cargarMain({ 'modal-carrito': modal });
  ctx.document.activeElement = ultimo;

  manejadores.keydown({ key: 'Tab', shiftKey: false, preventDefault() { prevenido = true; } });
  assert.equal(prevenido, true);
  assert.equal(foco, 'primero');
});

test('avisos sin emoji y menú con estado accesible', () => {
  assert.doesNotMatch(codigo, /[\u{1F300}-\u{1FAFF}]/u);
  assert.match(codigo, /setAttribute\('aria-expanded'/);
  assert.match(codigo, /setAttribute\('role',\s*'status'\)/);
});
