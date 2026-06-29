const API = 'http://localhost:3000';

/* ══════════════════════════════════
   ESTADO GLOBAL
══════════════════════════════════ */
let currentSection = 'books';
let allBooks       = [];
let allCategories  = [];
let allUsers       = [];
let currentUser    = null;

/* ══════════════════════════════════
   INIT
══════════════════════════════════ */
(function init() {
  const token = localStorage.getItem('token');
  if (!token) return (window.location.href = 'login.html');

  currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const role  = (currentUser?.role ?? currentUser?.roles ?? '').toUpperCase();

  /* Solo admin y superadmin pueden estar aquí */
  if (role !== 'ADMIN' && role !== 'SUPERADMIN') {
    return (window.location.href = '../index.html');
  }

  /* Mostrar datos del usuario en sidebar */
  const initials = (currentUser.name || 'A').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('user-avatar').textContent = initials;
  document.getElementById('user-name').textContent   = currentUser.name  || 'Admin';
  document.getElementById('user-role').textContent   = role;

  /* Mostrar sección usuarios solo a superadmin */
  if (role === 'SUPERADMIN') {
    document.getElementById('nav-users').style.display = 'flex';
  }

  loadBooks();
  loadCategories();
  if (role === 'SUPERADMIN') loadUsers();
})();

/* ══════════════════════════════════
   HELPERS
══════════════════════════════════ */
function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
  };
}

function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  document.getElementById('toast-icon').textContent = type === 'success' ? '✓' : '⚠';
  document.getElementById('toast-msg').textContent  = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

let pendingDeleteFn = null;

function confirmDelete(fn) {
  pendingDeleteFn = fn;
  document.getElementById('confirm-overlay').classList.add('open');
  document.getElementById('confirm-ok').onclick = async () => {
    closeConfirm();
    await fn();
  };
}

function closeConfirm() {
  document.getElementById('confirm-overlay').classList.remove('open');
  pendingDeleteFn = null;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

/* ══════════════════════════════════
   NAVEGACIÓN DE SECCIONES
══════════════════════════════════ */
function showSection(name) {
  currentSection = name;

  /* Secciones */
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(`section-${name}`).classList.add('active');

  /* Nav items */
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  event.currentTarget.classList.add('active');

  /* Topbar */
  const titles = { books: 'Libros', categories: 'Categorías', users: 'Usuarios' };
  document.getElementById('topbar-title').textContent = titles[name];

  /* Ocultar botón Agregar en usuarios (solo edición) */
  document.getElementById('btn-add').style.display = name === 'users' ? 'none' : '';
}

function openAddModal() {
  if (currentSection === 'books')      openBookModal();
  if (currentSection === 'categories') openCategoryModal();
}

/* ══════════════════════════════════
   LIBROS
══════════════════════════════════ */
async function loadBooks() {
  try {
    const res  = await fetch(`${API}/api/books`, { headers: getHeaders() });
    const data = await res.json();
    allBooks = Array.isArray(data) ? data : (data.books ?? data.data ?? []);
    renderBooks(allBooks);
    updateBookStats();
  } catch {
    showToast('No se pudieron cargar los libros', 'error');
  }
}

function updateBookStats() {
  document.getElementById('stat-total-books').textContent = allBooks.length;
  document.getElementById('stat-instock').textContent     = allBooks.filter(b => (b.quantity ?? b.stock ?? 0) > 0).length;
  document.getElementById('stat-nostock').textContent     = allBooks.filter(b => (b.quantity ?? b.stock ?? 0) === 0).length;
}

function renderBooks(books) {
  const tbody = document.getElementById('books-tbody');
  if (!books.length) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="7">No hay libros registrados</td></tr>`;
    return;
  }

  tbody.innerHTML = books.map(b => {
    const stock    = b.quantity ?? b.stock ?? 0;
    const catName  = b.category?.name ?? getCategoryName(b.categorId ?? b.categoryId) ?? '—';
    const stockBadge = stock > 0
      ? `<span class="badge badge-success">${stock}</span>`
      : `<span class="badge badge-warning">Sin stock</span>`;

    return `
      <tr>
        <td><strong>${esc(b.title)}</strong></td>
        <td>${esc(b.author)}</td>
        <td>${b.publishedYear ?? '—'}</td>
        <td>$${Number(b.price ?? 0).toFixed(2)}</td>
        <td>${stockBadge}</td>
        <td><span class="badge badge-accent">${esc(catName)}</span></td>
        <td>
          <div class="actions-cell">
            <button class="btn btn-sm" onclick="openBookModal(${b.id})">✏️ Editar</button>
            <button class="btn btn-sm btn-danger" onclick="confirmDelete(() => deleteBook(${b.id}))">🗑</button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

function filterBooks() {
  const q = document.getElementById('search-books').value.toLowerCase();
  renderBooks(allBooks.filter(b =>
    b.title?.toLowerCase().includes(q) ||
    b.author?.toLowerCase().includes(q)
  ));
}

function openBookModal(id = null) {
  document.getElementById('book-id').value       = id ?? '';
  document.getElementById('book-title').value    = '';
  document.getElementById('book-author').value   = '';
  document.getElementById('book-year').value     = '';
  document.getElementById('book-price').value    = '';
  document.getElementById('book-quantity').value = '';
  document.getElementById('book-category').value = '';
  document.getElementById('modal-book-title').textContent = id ? 'Editar libro' : 'Agregar libro';

  /* Cargar categorías en el select */
  const select = document.getElementById('book-category');
  select.innerHTML = '<option value="">Seleccionar...</option>' +
    allCategories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');

  if (id) {
    const book = allBooks.find(b => b.id === id);
    if (book) {
      document.getElementById('book-title').value    = book.title    ?? '';
      document.getElementById('book-author').value   = book.author   ?? '';
      document.getElementById('book-year').value     = book.publishedYear ?? '';
      document.getElementById('book-price').value    = book.price    ?? '';
      document.getElementById('book-quantity').value = book.quantity ?? book.stock ?? '';

      /* Normalizar el id de categoría: puede venir como categorId, categoryId
         o dentro de la relación book.category.id */
      const catId = book.categorId ?? book.categoryId ?? book.category?.id ?? '';
      document.getElementById('book-category').value = String(catId);
    }
  }

  openModal('modal-book');
}

async function saveBook() {
  const id       = document.getElementById('book-id').value;
  const title    = document.getElementById('book-title').value.trim();
  const author   = document.getElementById('book-author').value.trim();
  const year     = document.getElementById('book-year').value;
  const price    = document.getElementById('book-price').value;
  const quantity = document.getElementById('book-quantity').value;
  const categorId = document.getElementById('book-category').value;

  if (!title || !author || !year || !price || !quantity || !categorId) {
    showToast('Completa todos los campos', 'error'); return;
  }

  const body = {
    title, author,
    publishedYear: Number(year),
    price: Number(price),
    quantity: Number(quantity),
    categorId: Number(categorId),
  };

  try {
    const url    = id ? `${API}/api/books/${id}` : `${API}/api/books`;
    const method = id ? 'PATCH' : 'POST';
    const res    = await fetch(url, { method, headers: getHeaders(), body: JSON.stringify(body) });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Error al guardar');
    }

    closeModal('modal-book');
    showToast(id ? 'Libro actualizado' : 'Libro creado');
    loadBooks();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteBook(id) {
  try {
    const res = await fetch(`${API}/api/books/${id}`, { method: 'DELETE', headers: getHeaders() });
    if (!res.ok) throw new Error('Error al eliminar');
    showToast('Libro eliminado');
    loadBooks();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* ══════════════════════════════════
   CATEGORÍAS
══════════════════════════════════ */
async function loadCategories() {
  try {
    const res  = await fetch(`${API}/api/categories`, { headers: getHeaders() });
    const data = await res.json();
    allCategories = Array.isArray(data) ? data : (data.categories ?? data.data ?? []);
    renderCategories(allCategories);
  } catch {
    showToast('No se pudieron cargar las categorías', 'error');
  }
}

function getCategoryName(id) {
  return allCategories.find(c => c.id === id)?.name ?? null;
}

function renderCategories(cats) {
  const tbody = document.getElementById('categories-tbody');
  if (!cats.length) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="3">No hay categorías registradas</td></tr>`;
    return;
  }
  tbody.innerHTML = cats.map(c => `
    <tr>
      <td><span class="badge badge-accent">#${c.id}</span></td>
      <td>${esc(c.name)}</td>
      <td>
        <div class="actions-cell">
          <button class="btn btn-sm" onclick="openCategoryModal(${c.id})">✏️ Editar</button>
          <button class="btn btn-sm btn-danger" onclick="confirmDelete(() => deleteCategory(${c.id}))">🗑</button>
        </div>
      </td>
    </tr>`).join('');
}

function filterCategories() {
  const q = document.getElementById('search-categories').value.toLowerCase();
  renderCategories(allCategories.filter(c => c.name?.toLowerCase().includes(q)));
}

function openCategoryModal(id = null) {
  document.getElementById('cat-id').value   = id ?? '';
  document.getElementById('cat-name').value = '';
  document.getElementById('modal-cat-title').textContent = id ? 'Editar categoría' : 'Agregar categoría';

  if (id) {
    const cat = allCategories.find(c => c.id === id);
    if (cat) document.getElementById('cat-name').value = cat.name ?? '';
  }

  openModal('modal-category');
}

async function saveCategory() {
  const id   = document.getElementById('cat-id').value;
  const name = document.getElementById('cat-name').value.trim();

  if (!name) { showToast('Escribe un nombre para la categoría', 'error'); return; }

  try {
    const url    = id ? `${API}/api/categories/${id}` : `${API}/api/categories`;
    const method = id ? 'PATCH' : 'POST';
    const res    = await fetch(url, { method, headers: getHeaders(), body: JSON.stringify({ name }) });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Error al guardar');
    }

    closeModal('modal-category');
    showToast(id ? 'Categoría actualizada' : 'Categoría creada');
    loadCategories();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteCategory(id) {
  try {
    const res = await fetch(`${API}/api/categories/${id}`, { method: 'DELETE', headers: getHeaders() });
    if (!res.ok) throw new Error('Error al eliminar');
    showToast('Categoría eliminada');
    loadCategories();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* ══════════════════════════════════
   USUARIOS (solo superadmin)
══════════════════════════════════ */
async function loadUsers() {
  try {
    const res  = await fetch(`${API}/api/user`, { headers: getHeaders() });
    const data = await res.json();
    allUsers = Array.isArray(data) ? data : (data.users ?? data.data ?? []);
    renderUsers(allUsers);
  } catch {
    showToast('No se pudieron cargar los usuarios', 'error');
  }
}

function renderUsers(users) {
  const tbody = document.getElementById('users-tbody');
  if (!users.length) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="4">No hay usuarios registrados</td></tr>`;
    return;
  }

  const roleBadge = r => {
    if (r === 'superadmin') return `<span class="badge badge-danger">${r}</span>`;
    if (r === 'admin')      return `<span class="badge badge-accent">${r}</span>`;
    return `<span class="badge badge-success">${r ?? 'user'}</span>`;
  };

  tbody.innerHTML = users.map(u => `
    <tr>
      <td>${esc(u.name ?? '—')}</td>
      <td>${esc(u.email ?? '—')}</td>
      <td>${roleBadge(u.role ?? u.roles)}</td>
      <td>
        <div class="actions-cell">
          <button class="btn btn-sm" onclick="openUserModal(${u.id})">✏️ Editar</button>
          <button class="btn btn-sm btn-danger" onclick="confirmDelete(() => deleteUser(${u.id}))">🗑</button>
        </div>
      </td>
    </tr>`).join('');
}

function filterUsers() {
  const q = document.getElementById('search-users').value.toLowerCase();
  renderUsers(allUsers.filter(u =>
    u.name?.toLowerCase().includes(q) ||
    u.email?.toLowerCase().includes(q)
  ));
}

function openUserModal(id) {
  const user = allUsers.find(u => u.id === id);
  if (!user) return;

  document.getElementById('user-id-field').value       = id;
  document.getElementById('user-name-field').value     = user.name  ?? '';
  document.getElementById('user-email-field').value    = user.email ?? '';
  document.getElementById('user-password-field').value = '';

  openModal('modal-user');
}

async function saveUser() {
  const id       = document.getElementById('user-id-field').value;
  const name     = document.getElementById('user-name-field').value.trim();
  const email    = document.getElementById('user-email-field').value.trim();
  const password = document.getElementById('user-password-field').value;

  if (!name || !email) { showToast('Nombre y email son obligatorios', 'error'); return; }

  /* Si hay contraseña nueva → PUT (requiere los 3 campos)
     Si no hay contraseña    → PATCH (solo name y email)    */
  const hasPassword = password.length > 0;
  const method = hasPassword ? 'PUT' : 'PATCH';
  const body   = hasPassword
    ? { name, email, password }
    : { name, email };

  try {
    const res = await fetch(`${API}/api/user/${id}`, {
      method,
      headers: getHeaders(),
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Error al guardar');
    }

    closeModal('modal-user');
    showToast('Usuario actualizado');
    loadUsers();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteUser(id) {
  try {
    const res = await fetch(`${API}/api/user/${id}`, { method: 'DELETE', headers: getHeaders() });
    if (!res.ok) throw new Error('Error al eliminar');
    showToast('Usuario eliminado');
    loadUsers();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* ══════════════════════════════════
   UTILIDADES
══════════════════════════════════ */
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Cerrar modales con Escape */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  ['modal-book', 'modal-category', 'modal-user', 'confirm-overlay'].forEach(id => {
    document.getElementById(id)?.classList.remove('open');
  });
});
