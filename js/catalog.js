const API = 'http://localhost:3000';

/* ══════════════════════════════════
   ESTADO
══════════════════════════════════ */
let allBooks      = [];
let allCategories = [];
let currentSort   = { field: null, asc: true };

/* ══════════════════════════════════
   INIT
══════════════════════════════════ */
(function init() {
  const token = localStorage.getItem('token');
  if (!token) return (window.location.href = 'pages/login.html');

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = (user?.role ?? user?.roles ?? '').toUpperCase();

  /* Datos del usuario en navbar */
  const initials = (user.name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('user-avatar').textContent = initials;
  document.getElementById('user-name').textContent   = user.name || 'Usuario';

  /* Mostrar botón admin si corresponde */
  if (role === 'ADMIN' || role === 'SUPERADMIN') {
    document.getElementById('btn-admin').style.display = 'inline-flex';
  }

  loadCategories();
  loadBooks();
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

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'pages/login.html';
}

function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ══════════════════════════════════
   CARGA DE DATOS
══════════════════════════════════ */
async function loadCategories() {
  try {
    const res  = await fetch(`${API}/api/categories`, { headers: getHeaders() });
    const data = await res.json();
    allCategories = Array.isArray(data) ? data : (data.categories ?? data.data ?? []);
    populateCategoryFilter();
  } catch {
    showToast('No se pudieron cargar las categorías');
  }
}

async function loadBooks() {
  try {
    const res  = await fetch(`${API}/api/books`, { headers: getHeaders() });
    const data = await res.json();
    allBooks = Array.isArray(data) ? data : (data.books ?? data.data ?? []);
    applyFilters();
  } catch {
    showToast('No se pudo cargar el catálogo');
    document.getElementById('catalog-tbody').innerHTML =
      `<tr><td colspan="7" style="text-align:center;padding:2.5rem;color:var(--text-muted)">Error al cargar los libros</td></tr>`;
  }
}

function populateCategoryFilter() {
  const select = document.getElementById('filter-category');
  select.innerHTML = '<option value="">Todas las categorías</option>' +
    allCategories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
}

function getCategoryName(book) {
  /* Intenta obtener el nombre desde la relación o desde el array de categorías */
  if (book.category?.name) return book.category.name;
  const id = book.categorId ?? book.categoryId;
  return allCategories.find(c => c.id === id)?.name ?? '—';
}

/* ══════════════════════════════════
   FILTROS Y ORDENAMIENTO
══════════════════════════════════ */
function applyFilters() {
  const query    = document.getElementById('search-input').value.toLowerCase().trim();
  const catId    = document.getElementById('filter-category').value;
  const stockFilter = document.getElementById('filter-stock').value;

  let filtered = allBooks.filter(b => {
    const matchSearch = !query ||
      b.title?.toLowerCase().includes(query) ||
      b.author?.toLowerCase().includes(query);

    const bookCatId = String(b.categorId ?? b.categoryId ?? b.category?.id ?? '');
    const matchCat  = !catId || bookCatId === catId;

    const stock = b.quantity ?? b.stock ?? 0;
    const matchStock =
      stockFilter === ''            ? true :
      stockFilter === 'available'   ? stock > 0 :
      stockFilter === 'unavailable' ? stock === 0 : true;

    return matchSearch && matchCat && matchStock;
  });

  /* Ordenamiento */
  if (currentSort.field) {
    filtered = [...filtered].sort((a, b) => {
      const va = a[currentSort.field] ?? '';
      const vb = b[currentSort.field] ?? '';
      const cmp = typeof va === 'string'
        ? va.localeCompare(vb, 'es', { sensitivity: 'base' })
        : va - vb;
      return currentSort.asc ? cmp : -cmp;
    });
  }

  document.getElementById('results-count').textContent =
    `${filtered.length} ${filtered.length === 1 ? 'libro' : 'libros'}`;

  renderTable(filtered);
}

function sortBy(field) {
  if (currentSort.field === field) {
    currentSort.asc = !currentSort.asc;
  } else {
    currentSort = { field, asc: true };
  }

  /* Actualizar íconos */
  document.querySelectorAll('th').forEach(th => th.classList.remove('sorted'));
  const icon = document.getElementById(`sort-${field}`);
  if (icon) {
    icon.closest('th').classList.add('sorted');
    icon.textContent = currentSort.asc ? '↑' : '↓';
  }

  applyFilters();
}

/* ══════════════════════════════════
   RENDER
══════════════════════════════════ */
function renderTable(books) {
  const tbody = document.getElementById('catalog-tbody');

  if (!books.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7">
          <div class="empty-state">
            <div class="empty-icon">📭</div>
            <p>No se encontraron libros con esos filtros</p>
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = books.map(b => {
    const stock    = b.quantity ?? b.stock ?? 0;
    const catName  = getCategoryName(b);
    const stockBadge = stock > 0
      ? `<span class="badge badge-success">${stock} disp.</span>`
      : `<span class="badge badge-warning">Sin stock</span>`;

    return `
      <tr>
        <td class="book-title-cell">${esc(b.title)}</td>
        <td class="book-author-cell">${esc(b.author)}</td>
        <td>${b.publishedYear ?? '—'}</td>
        <td>$${Number(b.price ?? 0).toFixed(2)}</td>
        <td>${stockBadge}</td>
        <td><span class="badge badge-accent">${esc(catName)}</span></td>
        <td>
          <button class="btn" style="font-size:0.8rem;padding:0.3rem 0.7rem"
            onclick="openDetail(${b.id})">Ver más</button>
        </td>
      </tr>`;
  }).join('');
}

/* ══════════════════════════════════
   MODAL DETALLE
══════════════════════════════════ */
function openDetail(id) {
  const b = allBooks.find(b => b.id === id);
  if (!b) return;

  const stock   = b.quantity ?? b.stock ?? 0;
  const catName = getCategoryName(b);

  document.getElementById('detail-title').textContent    = b.title    ?? '—';
  document.getElementById('detail-author').textContent   = b.author   ?? '—';
  document.getElementById('detail-year').textContent     = b.publishedYear ?? '—';
  document.getElementById('detail-category').textContent = catName;
  document.getElementById('detail-price').textContent    = `$${Number(b.price ?? 0).toFixed(2)}`;
  document.getElementById('detail-stock').textContent    = stock > 0 ? `${stock} disponibles` : 'Sin stock';

  document.getElementById('modal-book').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-book').classList.remove('open');
}

/* Cerrar modal con Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
