// ==========================================
// YersonComponents - Script Principal Compartido
// ==========================================

// 1. GESTIÓN DEL CARRITO (PERSISTENCIA CON LOCALSTORAGE)
function cargarCarrito() {
  try {
    const guardado = localStorage.getItem('yersoncomponents_carrito');
    return guardado ? JSON.parse(guardado) : [];
  } catch (e) {
    console.error('Error cargando el carrito:', e);
    return [];
  }
}

let carrito = cargarCarrito();
let focoAnteriorDelCarrito = null;

function guardarCarrito() {
  try {
    localStorage.setItem('yersoncomponents_carrito', JSON.stringify(carrito));
  } catch (e) {
    console.error('Error guardando el carrito:', e);
  }
  actualizarVistaCarrito();
}

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  guardarCarrito();
  mostrarToast(`Componente agregado: ${nombre}`);
  abrirCarrito();
}

function eliminarItem(index) {
  carrito.splice(index, 1);
  guardarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
}

function calcularTotal() {
  return carrito.reduce((acc, item) => acc + item.precio, 0);
}

function actualizarVistaCarrito() {
  const contadores = document.querySelectorAll('.contador-carrito-badge');
  contadores.forEach((el) => {
    el.textContent = carrito.length;
  });

  const lista = document.getElementById('lista-carrito');
  const totalEl = document.getElementById('total-carrito');

  if (!lista || !totalEl) return;

  lista.innerHTML = '';

  if (carrito.length === 0) {
    const vacio = document.createElement('p');
    vacio.className = 'modal__vacio';
    vacio.textContent = 'La lista está vacía. Explora el catálogo para agregar componentes.';
    lista.appendChild(vacio);
    totalEl.textContent = '$0.00';
    return;
  }

  carrito.forEach((item, idx) => {
    const fila = document.createElement('div');
    fila.className = 'modal__item';

    const datos = document.createElement('div');
    const nombre = document.createElement('span');
    nombre.className = 'modal__item__name';
    nombre.textContent = item.nombre;
    const precio = document.createElement('span');
    precio.className = 'modal__item__price';
    precio.textContent = `$${item.precio.toFixed(2)}`;
    datos.appendChild(nombre);
    datos.appendChild(precio);

    const quitar = document.createElement('button');
    quitar.className = 'text-link';
    quitar.type = 'button';
    quitar.textContent = 'Quitar';
    quitar.setAttribute('aria-label', `Quitar ${item.nombre} de la lista`);
    quitar.addEventListener('click', () => eliminarItem(idx));

    fila.appendChild(datos);
    fila.appendChild(quitar);
    lista.appendChild(fila);
  });

  totalEl.textContent = `$${calcularTotal().toFixed(2)}`;
}

function abrirCarrito() {
  const modal = document.getElementById('modal-carrito');
  if (modal) {
    focoAnteriorDelCarrito = document.activeElement;
    actualizarVistaCarrito();
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    const botonCerrar = modal.querySelector('.modal__head button');
    if (botonCerrar && typeof botonCerrar.focus === 'function') {
      botonCerrar.focus();
    }
  }
}

function cerrarCarrito() {
  const modal = document.getElementById('modal-carrito');
  if (modal) {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (focoAnteriorDelCarrito && typeof focoAnteriorDelCarrito.focus === 'function') {
    focoAnteriorDelCarrito.focus();
    focoAnteriorDelCarrito = null;
  }
}

// 2. MENÚ MÓVIL RESPONSIVE
function toggleMenuMovil() {
  const menu = document.getElementById('menu-movil');
  const boton = document.querySelector('[aria-controls="menu-movil"]');

  if (!menu) return;

  const abierto = !menu.classList.contains('is-open');
  if (abierto) {
    menu.classList.add('is-open');
  } else {
    menu.classList.remove('is-open');
  }

  if (boton) {
    boton.setAttribute('aria-expanded', String(abierto));
    boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  }
}

// 3. TOAST NOTIFICACIÓN FLOTANTE
function obtenerToast() {
  let toast = document.getElementById('toast-notificacion');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notificacion';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.hidden = true;
    document.body.appendChild(toast);
  }
  return toast;
}

function mostrarToast(mensaje) {
  const toast = obtenerToast();
  toast.textContent = mensaje;
  toast.hidden = false;

  setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

// 4. INICIALIZACIÓN AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', () => {
  actualizarVistaCarrito();
  obtenerToast();

  const modal = document.getElementById('modal-carrito');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        cerrarCarrito();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    const modal = document.getElementById('modal-carrito');
    const abierto = modal && !modal.classList.contains('hidden');
    if (!abierto) return;

    if (e.key === 'Escape') {
      cerrarCarrito();
      return;
    }

    if (e.key !== 'Tab') return;

    const focusables = Array.from(modal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ));
    if (!focusables.length) return;

    const primero = focusables[0];
    const ultimo = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  });

  const textareaMensaje = document.getElementById('mensaje');
  const bannerCarrito = document.getElementById('banner-carrito-contacto');

  if (textareaMensaje && carrito.length > 0) {
    if (bannerCarrito) {
      bannerCarrito.classList.remove('hidden');
      const cantEl = document.getElementById('banner-cant-items');
      const totalEl = document.getElementById('banner-total-items');
      if (cantEl) cantEl.textContent = carrito.length;
      if (totalEl) totalEl.textContent = `$${calcularTotal().toFixed(2)}`;
    }

    if (!textareaMensaje.value.trim()) {
      const listaPiezas = carrito.map((item) => `- ${item.nombre} ($${item.precio.toFixed(2)})`).join('\n');
      textareaMensaje.value = `Hola, me interesa cotizar estos componentes del catálogo:\n\n${listaPiezas}\n\nTotal estimado: $${calcularTotal().toFixed(2)}\n\n¿Hay disponibilidad para entrega o envío?`;
    }
  }
});
