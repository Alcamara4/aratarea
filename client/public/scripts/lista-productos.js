// Elemento donde se listan los productos
const listado = document.getElementById('lista-productos');
// URL base de la API de productos
const API = 'http://localhost:3000/api/productos';

const obtenerProductos = async () => {
  const response = await fetch(API);
  const productos = await response.json();
  return productos;
}

// Crea un nuevo producto (POST)
const crearProducto = async (data) => {
  const response = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}

// Actualiza un producto por ID (PUT)
const actualizarProducto = async (id, data) => {
  const response = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}

// Elimina un producto por ID (DELETE)
const borrarProducto = async (id) => {
  const response = await fetch(`${API}/${id}`, { method: 'DELETE' });
  return response.json();
}

// Abre un modal de Bootstrap dado su id
const abrirModal = (modalId) => new bootstrap.Modal(document.getElementById(modalId));

const renderizarProductos = async () => {
  const productos = await obtenerProductos();
  listado.innerHTML = '';

  // Renderiza cada producto en la lista
  productos.forEach(producto => {
    const item = document.createElement('li');
    item.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');

    const left = document.createElement('div');
    left.style.cursor = 'pointer';
    left.textContent = `${producto.nombre} - $${producto.precio}`;
    left.addEventListener('click', () => {
      window.location.href = `/client/productos/show.html?producto=${producto.id}`;
    });

    const btnGroup = document.createElement('div');

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-sm btn-primary me-2';
    editBtn.textContent = 'Editar';
    editBtn.addEventListener('click', () => openEditModal(producto));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-sm btn-danger';
    deleteBtn.textContent = 'Borrar';
    deleteBtn.addEventListener('click', async () => {
      if (!confirm(`¿Eliminar ${producto.nombre}?`)) return;
      await borrarProducto(producto.id);
      renderizarProductos();
    });

    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);

    item.appendChild(left);
    item.appendChild(btnGroup);
    listado.appendChild(item);
  });
}

const openEditModal = (producto) => {
  document.getElementById('edit-id').value = producto.id;
  document.getElementById('edit-nombre').value = producto.nombre || '';
  document.getElementById('edit-categoria').value = producto.categoria || '';
  document.getElementById('edit-precio').value = producto.precio || '';
  document.getElementById('edit-imgUrl').value = producto.imgUrl || '';
  abrirModal('editProductModal').show();
}

document.addEventListener('DOMContentLoaded', () => {
  renderizarProductos();

  const createForm = document.getElementById('createProductForm');
  const editForm = document.getElementById('editProductForm');

  createForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      nombre: document.getElementById('create-nombre').value,
      categoria: document.getElementById('create-categoria').value,
      precio: parseFloat(document.getElementById('create-precio').value),
      imgUrl: document.getElementById('create-imgUrl').value
    };

    await crearProducto(data);
    const modalEl = document.getElementById('createProductModal');
    bootstrap.Modal.getInstance(modalEl).hide();
    createForm.reset();
    renderizarProductos();
  });

  editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-id').value;
    const data = {
      nombre: document.getElementById('edit-nombre').value,
      categoria: document.getElementById('edit-categoria').value,
      precio: parseFloat(document.getElementById('edit-precio').value),
      imgUrl: document.getElementById('edit-imgUrl').value
    };

    await actualizarProducto(id, data);
    const modalEl = document.getElementById('editProductModal');
    bootstrap.Modal.getInstance(modalEl).hide();
    renderizarProductos();
  });
});