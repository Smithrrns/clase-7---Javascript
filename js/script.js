// Array de objetos del catálogo
const productos = [
  { id: 1, nombre: "Virgin", artista: "Lorde", precio: 29990, tipo: "Vinilo", favorito: false },
  { id: 2, nombre: "Melt", artista: "Not For Radio", precio: 24990, tipo: "Vinilo", favorito: false },
  { id: 3, nombre: "Charm", artista: "Clairo", precio: 31990, tipo: "Vinilo", favorito: false },
  { id: 4, nombre: "Lost Weekend", artista: "Phoebe Bridgers", precio: 29990, tipo: "Vinilo", favorito: false },
  { id: 5, nombre: "Addison", artista: "Addison Rae", precio: 14990, tipo: "CD", favorito: false },
  { id: 6, nombre: "Hickey (signed)", artista: "Royel Otis", precio: 13990, tipo: "CD", favorito: false },
  { id: 7, nombre: "EDAABP", artista: "Hayley Williams", precio: 16990, tipo: "CD", favorito: false },
  { id: 8, nombre: "You seem pretty sad for a girl so in love", artista: "Olivia Rodrigo", precio: 16990, tipo: "CD", favorito: false }
];

let siguienteId = productos.length + 1;

// Selección de elementos del DOM
const contenedorItems = document.querySelector("#contenedor-items");
const formProducto = document.querySelector("#form-producto");
const inputNombre = document.querySelector("#input-nombre");
const inputArtista = document.querySelector("#input-artista");
const inputPrecio = document.querySelector("#input-precio");
const inputTipo = document.querySelector("#input-tipo");
const mensajeFeedback = document.querySelector("#mensaje-feedback");

// Utilidades en CLP
function formatearPrecio(precio) {
  return precio.toLocaleString("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function mostrarFeedback(texto, tipo = "exito") {
  mensajeFeedback.textContent = texto;
  mensajeFeedback.className = `mensaje-feedback visible ${tipo}`;

  setTimeout(() => {
    mensajeFeedback.classList.remove("visible");
  }, 2200);
}

function resaltarItem(id) {
  const item = document.querySelector(`.item-producto[data-id="${id}"]`);
  if (!item) return;
  item.classList.add("resaltado");
  setTimeout(() => item.classList.remove("resaltado"), 900);
}

// Renderizado de Productos
function renderizarProductos(lista = productos) {
  if (lista.length === 0) {
    contenedorItems.innerHTML = `<p class="sin-resultados">No se encontraron productos.</p>`;
    return;
  }

  contenedorItems.innerHTML = lista.map(producto => `
    <div class="item-producto" data-id="${producto.id}">
      <div class="item-info">
        <h3>${producto.nombre}</h3>
        <p>${producto.artista} — <span class="tipo">${producto.tipo}</span></p>
        <span class="precio">${formatearPrecio(producto.precio)}</span>
      </div>
      <div class="item-acciones">
        <button class="btn-favorito ${producto.favorito ? "activo" : ""}" data-accion="favorito" data-id="${producto.id}">
          ${producto.favorito ? "Favorito" : "Favorito"}
        </button>
        <button class="btn-eliminar" data-accion="eliminar" data-id="${producto.id}">Eliminar</button>
      </div>
    </div>
  `).join("");
}

// Agregar producto por medio del formulario
formProducto.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = inputNombre.value.trim();
  const artista = inputArtista.value.trim();
  const precio = Number(inputPrecio.value);
  const tipo = inputTipo.value;

  if (!nombre || !artista || !precio || precio <= 0) {
    mostrarFeedback("Completa todos los campos con valores válidos.", "error");
    return;
  }

  const nuevoProducto = {
    id: siguienteId++,
    nombre,
    artista,
    precio,
    tipo,
    favorito: false
  };

  productos.push(nuevoProducto);
  renderizarProductos();
  resaltarItem(nuevoProducto.id);
  mostrarFeedback(`"${nombre}" agregado al catálogo.`, "exito");

  formProducto.reset();
  inputNombre.focus();
});

// Dar a "Favorito" o a "Eliminar"
contenedorItems.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button");
  if (!boton) return;

  const id = Number(boton.dataset.id);
  const accion = boton.dataset.accion;
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  if (accion === "eliminar") {
    const index = productos.findIndex((p) => p.id === id);
    productos.splice(index, 1);
    renderizarProductos();
    mostrarFeedback(`"${producto.nombre}" eliminado del catálogo.`, "eliminado");
  }

  if (accion === "favorito") {
    producto.favorito = !producto.favorito;
    renderizarProductos();
    mostrarFeedback(
      producto.favorito
        ? `"${producto.nombre}" marcado como favorito.`
        : `"${producto.nombre}" quitado de favoritos.`,
      "exito"
    );
  }
});

// Primer render al cargar la página
renderizarProductos();
