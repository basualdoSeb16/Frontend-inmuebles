
const API = "http://localhost:3000/api";

/* =====================================================
   ESTADO DE LA PANTALLA
===================================================== */

let currentSection = "clientes";
let currentRecords = [];
let editingRecord = null;

const sections = {
  clientes: {
    title: "Clientes",
    description: "Listado de clientes registrados.",
    endpoint: "/clientes",
    idField: "id_cliente",
    fields: [
      { name: "tipo_persona", label: "Tipo de persona", type: "select", options: ["FISICA", "JURIDICA"], required: true },
      { name: "tipo_documento", label: "Tipo de documento", type: "select", options: ["DNI", "CUIT", "CUIL", "PASAPORTE", "OTRO"], required: true },
      { name: "nro_documento", label: "Número de documento", required: true },
      { name: "nombres", label: "Nombres" },
      { name: "apellidos", label: "Apellidos" },
      { name: "razon_social", label: "Razón social" },
      { name: "email", label: "Correo electrónico", type: "email" },
      { name: "telefono", label: "Teléfono" },
      { name: "fecha_nacimiento", label: "Fecha de nacimiento", type: "date" }
    ]
  },

  alquileres: {
    title: "Alquileres",
    description: "Listado de alquileres registrados.",
    endpoint: "/alquileres",
    idField: "id_alquiler",
    fields: [
      { name: "id_inmueble", label: "ID del inmueble", type: "number", required: true },
      { name: "id_cliente", label: "ID del cliente", type: "number", required: true },
      { name: "fecha_inicio", label: "Fecha de inicio", type: "date", required: true },
      { name: "fecha_fin", label: "Fecha de finalización", type: "date" },
      { name: "monto_acordado", label: "Monto acordado", type: "number", required: true },
      { name: "moneda", label: "Moneda", type: "select", options: ["ARS", "USD"], required: true },
      { name: "frecuencia_pago", label: "Frecuencia de pago", type: "select", options: ["MENSUAL", "QUINCENAL", "SEMANAL", "DIARIA"] },
      { name: "estado_alquiler", label: "Estado", type: "select", options: ["PENDIENTE", "VIGENTE"] },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true }
    ]
  },

  pagos: {
    title: "Pagos",
    description: "Listado de pagos registrados.",
    endpoint: "/pagos",
    idField: "id_pago",
    fields: [
      { name: "id_alquiler", label: "ID del alquiler", type: "number", required: true },
      { name: "monto_total", label: "Monto total", type: "number", required: true },
      { name: "fecha_vencimiento", label: "Fecha de vencimiento", type: "date" },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true }
    ]
  }
};

/* =====================================================
   INICIO
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const user = getCurrentUser();

  if (!token || !user) {
    window.location.href = "./pages/login.html";
    return;
  }

  const roles = getUserRoles(user);
  const isEmployee = roles.some(role =>
    normalizeRole(role) === "EMPLEADO"
  );

  if (!isEmployee) {
    showToast("Esta pantalla es exclusiva para empleados.");
    setTimeout(() => {
      window.location.href = "./pages/login.html";
    }, 1200);
    return;
  }

  const fullName = [
    user.nombres,
    user.apellidos
  ].filter(Boolean).join(" ");

  document.getElementById("user-name").textContent =
    fullName || user.nombre_usuario || "Empleado";

  document.getElementById("user-role").textContent = "Empleado";

  document.getElementById("user-avatar").textContent =
    (user.nombres || user.nombre_usuario || "E").charAt(0).toUpperCase();

  document.getElementById("record-form").addEventListener("submit", saveRecord);

  showSection("clientes");
});

/* =====================================================
   SESIÓN Y ROLES
===================================================== */

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function getUserRoles(user) {
  if (Array.isArray(user.roles)) return user.roles;
  if (user.role) return [user.role];
  return [];
}

function normalizeRole(role) {
  return String(role || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .trim();
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "./pages/login.html";
}

/* =====================================================
   PETICIONES HTTP
===================================================== */

async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers
    }
  });

  const text = await response.text();
  let data = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (response.status === 401 || response.status === 403) {
    if (response.status === 401) {
      logout();
    }

    throw new Error(
      data?.mensaje ||
      data?.message ||
      "No tenés autorización para realizar esta operación."
    );
  }

  if (!response.ok) {
    throw new Error(
      data?.mensaje ||
      data?.message ||
      data?.error ||
      `Error HTTP ${response.status}`
    );
  }

  return data;
}

function extractRecords(data) {
  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.datos)) return data.datos;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.registros)) return data.registros;

  if (Array.isArray(data?.clientes)) return data.clientes;
  if (Array.isArray(data?.alquileres)) return data.alquileres;
  if (Array.isArray(data?.pagos)) return data.pagos;

  return [];
}

/* =====================================================
   CAMBIO DE SECCIÓN
===================================================== */

function showSection(section) {
  if (!sections[section]) return;

  currentSection = section;
  editingRecord = null;

  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.section === section
    );
  });

  const config = sections[section];

  document.getElementById("section-title").textContent = config.title;
  document.getElementById("section-description").textContent = config.description;
  document.getElementById("btn-create").textContent = `+ Nuevo ${singular(section)}`;
  document.getElementById("search-input").value = "";

  loadCurrentSection();
}

function singular(section) {
  return {
    clientes: "cliente",
    alquileres: "alquiler",
    pagos: "pago"
  }[section];
}

/* =====================================================
   CARGAR REGISTROS
===================================================== */

async function loadCurrentSection() {
  const tbody = document.getElementById("records-tbody");

  tbody.innerHTML = `
    <tr>
      <td colspan="10" class="empty-cell">Cargando información...</td>
    </tr>
  `;

  try {
    const config = sections[currentSection];
    const response = await apiRequest(config.endpoint);

    currentRecords = extractRecords(response);

    renderRecords();
    updateStats();
  } catch (error) {
    currentRecords = [];
    renderRecords();

    tbody.innerHTML = `
      <tr>
        <td colspan="10" class="empty-cell">
          ${escapeHTML(error.message)}
        </td>
      </tr>
    `;

    showToast(error.message);
  }
}

/* =====================================================
   TABLA
===================================================== */

function renderRecords() {
  const config = sections[currentSection];
  const search = document.getElementById("search-input").value
    .toLowerCase()
    .trim();

  const filtered = currentRecords.filter(record => {
    const values = getRecordValues(record);
    return values.some(value =>
      String(value ?? "").toLowerCase().includes(search)
    );
  });

  const columns = getColumns(currentSection);

  document.getElementById("records-thead").innerHTML = `
    <tr>
      ${columns.map(column => `<th>${escapeHTML(column.label)}</th>`).join("")}
      <th>Acciones</th>
    </tr>
  `;

  const tbody = document.getElementById("records-tbody");

  if (!filtered.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="${columns.length + 1}" class="empty-cell">
          No se encontraron registros.
        </td>
      </tr>
    `;
  } else {
    tbody.innerHTML = filtered.map(record => {
      const id = record[config.idField];

      return `
        <tr>
          ${columns.map(column => `
            <td>${escapeHTML(formatValue(getNestedValue(record, column.field)))}</td>
          `).join("")}
          <td>
            <button class="btn-edit" data-edit-id="${escapeHTML(id)}">
              Editar
            </button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-edit-id]").forEach(button => {
      button.addEventListener("click", () => {
        const record = currentRecords.find(item =>
          String(item[config.idField]) === button.dataset.editId
        );

        if (record) openEditModal(record);
      });
    });
  }

  document.getElementById("results-count").textContent =
    `${filtered.length} ${filtered.length === 1 ? "registro" : "registros"}`;
}

function getColumns(section) {
  const common = {
    clientes: [
      { label: "ID", field: "id_cliente" },
      { label: "Nombre", field: "persona.nombres" },
      { label: "Apellido", field: "persona.apellidos" },
      { label: "Razón social", field: "persona.razon_social" },
      { label: "Documento", field: "persona.nro_documento" },
      { label: "Correo", field: "persona.email" },
      { label: "Teléfono", field: "persona.telefono" }
    ],
    alquileres: [
      { label: "ID", field: "id_alquiler" },
      { label: "Inmueble", field: "id_inmueble" },
      { label: "Cliente", field: "cliente.persona.nombres" },
      { label: "Inicio", field: "fecha_inicio" },
      { label: "Fin", field: "fecha_fin" },
      { label: "Monto", field: "monto_acordado" },
      { label: "Estado", field: "estado_alquiler" }
    ],
    pagos: [
      { label: "ID", field: "id_pago" },
      { label: "Alquiler", field: "id_alquiler" },
      { label: "Monto", field: "monto_total" },
      { label: "Vencimiento", field: "fecha_vencimiento" },
      { label: "Estado", field: "estado_pago" }
    ]
  };

  return common[section];
}

function getRecordValues(record) {
  return Object.values(record).flatMap(value => {
    if (value && typeof value === "object") {
      return Object.values(value).map(item =>
        item && typeof item === "object" ? "" : item
      );
    }
    return [value];
  });
}

function getNestedValue(object, path) {
  return path.split(".").reduce((value, key) =>
    value == null ? undefined : value[key], object
  );
}

function formatValue(value) {
  if (value === null || value === undefined || value === "") return "—";

  if (typeof value === "boolean") return value ? "Sí" : "No";

  if (typeof value === "string" && value.includes("T")) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString("es-AR");
    }
  }

  return String(value);
}

/* =====================================================
   CONTADORES
===================================================== */

async function updateStats() {
  const endpoints = [
    { id: "stat-clientes", endpoint: "/clientes" },
    { id: "stat-alquileres", endpoint: "/alquileres" },
    { id: "stat-pagos", endpoint: "/pagos" }
  ];

  for (const item of endpoints) {
    try {
      const response = await apiRequest(item.endpoint);
      const records = extractRecords(response);

      document.getElementById(item.id).textContent = records.length;
    } catch {
      document.getElementById(item.id).textContent = "—";
    }
  }
}

/* =====================================================
   MODAL: CREAR Y EDITAR
===================================================== */

function openCreateModal() {
  editingRecord = null;

  document.getElementById("modal-title").textContent =
    `Nuevo ${singular(currentSection)}`;

  document.getElementById("btn-save").textContent = "Guardar registro";
  document.getElementById("form-error").textContent = "";

  buildForm({});
  document.getElementById("modal-record").classList.add("open");
}

function openEditModal(record) {
  editingRecord = record;

  document.getElementById("modal-title").textContent =
    `Editar ${singular(currentSection)}`;

  document.getElementById("btn-save").textContent = "Guardar cambios";
  document.getElementById("form-error").textContent = "";

  buildForm(record);
  document.getElementById("modal-record").classList.add("open");
}

function buildForm(record) {
  const config = sections[currentSection];
  const container = document.getElementById("record-fields");

  container.innerHTML = config.fields.map(field => {
    const value = getFieldValue(record, field.name);
    const required = field.required ? "required" : "";
    const full = field.full ? "full" : "";

    let control = "";

    if (field.type === "select") {
      control = `
        <select name="${field.name}" ${required}>
          <option value="">Seleccionar...</option>
          ${field.options.map(option => `
            <option value="${option}" ${String(value) === option ? "selected" : ""}>
              ${option}
            </option>
          `).join("")}
        </select>
      `;
    } else if (field.type === "textarea") {
      control = `
        <textarea name="${field.name}" ${required}>${escapeHTML(value ?? "")}</textarea>
      `;
    } else {
      control = `
        <input
          type="${field.type || "text"}"
          name="${field.name}"
          value="${escapeHTML(value ?? "")}"
          ${required}
          ${field.type === "number" ? 'step="any"' : ""}
        />
      `;
    }

    return `
      <div class="form-group ${full}">
        <label>${escapeHTML(field.label)}${field.required ? " *" : ""}</label>
        ${control}
      </div>
    `;
  }).join("");
}

function getFieldValue(record, name) {
  if (!record) return "";

  if (name === "nombres" || name === "apellidos" ||
      name === "razon_social" || name === "nro_documento" ||
      name === "email" || name === "telefono" ||
      name === "fecha_nacimiento") {
    if (currentSection === "clientes") {
      return record.persona?.[name] ?? record[name] ?? "";
    }
  }

  return record[name] ?? "";
}

function closeModal() {
  document.getElementById("modal-record").classList.remove("open");
  document.getElementById("record-form").reset();
  editingRecord = null;
}

/* =====================================================
   GUARDAR REGISTROS
===================================================== */


async function saveRecord(event) {
  event.preventDefault();

  const config = sections[currentSection];
  const isEditing = Boolean(editingRecord);
  const form = new FormData(event.target);
  const payload = {};

  for (const field of config.fields) {
    let value = form.get(field.name);

    if (value === null || value === "") continue;

    if (field.type === "number") {
      value = Number(value);
    }

    payload[field.name] = value;
  }

  const errorBox = document.getElementById("form-error");
  const saveButton = document.getElementById("btn-save");

  errorBox.textContent = "";
  saveButton.disabled = true;
  saveButton.textContent = "Guardando...";

  try {
    let endpoint = config.endpoint;
    let method = "POST";

    if (isEditing) {
      endpoint += `/${editingRecord[config.idField]}`;
      method = "PATCH";
    }

    await apiRequest(endpoint, {
      method,
      body: JSON.stringify(payload)
    });

    closeModal();

    showToast(
      isEditing
        ? "Registro actualizado correctamente."
        : "Registro creado correctamente."
    );

    await loadCurrentSection();

  } catch (error) {
    errorBox.textContent = error.message;
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = isEditing
      ? "Guardar cambios"
      : "Guardar registro";
  }
}

/* =====================================================
   UTILIDADES
===================================================== */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

let toastTimeout;

function showToast(message) {
  const toast = document.getElementById("toast");

  document.getElementById("toast-msg").textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* Cerrar modal al hacer clic fuera de él */
document.getElementById("modal-record").addEventListener("click", event => {
  if (event.target.id === "modal-record") {
    closeModal();
  }
});
