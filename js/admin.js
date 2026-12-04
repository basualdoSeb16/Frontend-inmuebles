
const API = "http://localhost:3000/api";

/* =========================================================
   CONFIGURACIÓN DE MÓDULOS
========================================================= */

const modules = {
  inmuebles: {
    title: "Inmuebles",
    endpoint: "inmuebles",
    idField: "id_inmueble",
    fields: [
      { name: "id_domicilio", label: "Domicilio", type: "select", source: "domicilios", required: true },
      { name: "id_propietario", label: "Propietario", type: "select", source: "propietarios", required: true },
      { name: "tipo_inmueble", label: "Tipo de inmueble", type: "select", options: ["CASA", "DEPARTAMENTO", "LOCAL", "OFICINA", "TERRENO", "OTRO"], required: true },
      { name: "descripcion", label: "Descripción", type: "textarea", full: true },
      { name: "superficie", label: "Superficie", type: "number" },
      { name: "cantidad_ambientes", label: "Ambientes", type: "number" },
      { name: "cantidad_dormitorios", label: "Dormitorios", type: "number" },
      { name: "cantidad_banios", label: "Baños", type: "number" },
      { name: "precio", label: "Precio", type: "number", required: true },
      { name: "moneda", label: "Moneda", type: "select", options: ["ARS", "USD"] },
      { name: "fecha_ingreso", label: "Fecha de ingreso", type: "date", required: true }
    ]
  },

  clientes: {
    title: "Clientes",
    endpoint: "clientes",
    idField: "id_cliente",
    fields: [
      { name: "tipo_persona", label: "Tipo de persona", type: "select", options: ["FISICA", "JURIDICA"], required: true },
      { name: "tipo_documento", label: "Tipo de documento", type: "select", options: ["DNI", "CUIT", "CUIL", "PASAPORTE", "OTRO"], required: true },
      { name: "nro_documento", label: "Número de documento", type: "text", required: true },
      { name: "nombres", label: "Nombres", type: "text" },
      { name: "apellidos", label: "Apellidos", type: "text" },
      { name: "razon_social", label: "Razón social", type: "text" },
      { name: "telefono", label: "Teléfono", type: "text" },
      { name: "email", label: "Correo electrónico", type: "email" },
      { name: "fecha_nacimiento", label: "Fecha de nacimiento", type: "date" }
    ]
  },

  propietarios: {
    title: "Propietarios",
    endpoint: "propietarios",
    idField: "id_propietario",
    fields: [
      { name: "tipo_persona", label: "Tipo de persona", type: "select", options: ["FISICA", "JURIDICA"], required: true },
      { name: "tipo_documento", label: "Tipo de documento", type: "select", options: ["DNI", "CUIT", "CUIL", "PASAPORTE", "OTRO"], required: true },
      { name: "nro_documento", label: "Número de documento", type: "text", required: true },
      { name: "nombres", label: "Nombres", type: "text" },
      { name: "apellidos", label: "Apellidos", type: "text" },
      { name: "razon_social", label: "Razón social", type: "text" },
      { name: "telefono", label: "Teléfono", type: "text" },
      { name: "email", label: "Correo electrónico", type: "email" },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true }
    ]
  },

  domicilios: {
    title: "Domicilios",
    endpoint: "domicilios",
    idField: "id_domicilio",
    fields: [
      { name: "id_persona", label: "Persona", type: "select", source: "personas", required: true },
      { name: "tipo_domicilio", label: "Tipo de domicilio", type: "select", options: ["PARTICULAR", "LEGAL", "COMERCIAL", "OTRO"] },
      { name: "calle", label: "Calle", type: "text", required: true },
      { name: "numero", label: "Número", type: "text" },
      { name: "piso", label: "Piso", type: "text" },
      { name: "departamento", label: "Departamento", type: "text" },
      { name: "localidad", label: "Localidad", type: "text", required: true },
      {
        name: "provincia",
        label: "Provincia",
        type: "select",
        options: [
          "Buenos Aires", "Catamarca", "Chaco", "Chubut",
          "Ciudad Autonoma de Buenos Aires", "Cordoba",
          "Corrientes", "Entre Rios", "Formosa", "Jujuy",
          "La Pampa", "La Rioja", "Mendoza", "Misiones",
          "Neuquen", "Rio Negro", "Salta", "San Juan",
          "San Luis", "Santa Cruz", "Santa Fe",
          "Santiago del Estero", "Tierra del Fuego", "Tucuman"
        ],
        required: true
      },
      { name: "codigo_postal", label: "Código postal", type: "text" },
      { name: "referencia", label: "Referencia", type: "textarea", full: true }
    ]
  },

  alquileres: {
    title: "Alquileres",
    endpoint: "alquileres",
    idField: "id_alquiler",
    fields: [
      { name: "id_inmueble", label: "Inmueble disponible", type: "select", source: "inmuebles", required: true },
      { name: "id_cliente", label: "Cliente", type: "select", source: "clientes", required: true },
      { name: "fecha_inicio", label: "Fecha de inicio", type: "date", required: true },
      { name: "fecha_fin", label: "Fecha de finalización", type: "date" },
      { name: "monto_acordado", label: "Monto acordado", type: "number", required: true },
      { name: "moneda", label: "Moneda", type: "select", options: ["ARS", "USD"] },
      { name: "frecuencia_pago", label: "Frecuencia de pago", type: "select", options: ["MENSUAL", "QUINCENAL", "SEMANAL", "DIARIA"] },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true }
    ]
  },

  pagos: {
    title: "Pagos",
    endpoint: "pagos",
    idField: "id_pago",
    fields: [
      { name: "id_alquiler", label: "Alquiler", type: "select", source: "alquileres", required: true },
      { name: "monto_total", label: "Monto total", type: "number", required: true },
      { name: "fecha_vencimiento", label: "Fecha de vencimiento", type: "date" },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true },
      { name: "id_metodo_pago", label: "Método de pago", type: "select", source: "metodos-pago", required: true },
      { name: "monto_abono", label: "Monto del primer abono", type: "number", required: true },
      { name: "descripcion_abono", label: "Descripción del abono", type: "textarea", full: true },
      { name: "referencia_operacion", label: "Referencia de operación", type: "text" }
    ]
  },

  users: {
    title: "Usuarios",
    endpoint: "user",
    idField: "id_usuario",
    fields: [
      { name: "id_persona", label: "Persona", type: "select", source: "personas-usuarios", required: true },
      { name: "nombre_usuario", label: "Nombre de usuario", type: "text", required: true },
      { name: "password", label: "Contraseña", type: "password", required: true },
      { name: "id_rol", label: "Rol", type: "select", source: "roles", required: true }
    ]
  },

  roles: {
    title: "Roles",
    endpoint: "roles",
    idField: "id_rol",
    fields: [
      { name: "nombre_rol", label: "Nombre del rol", type: "text", required: true },
      { name: "descripcion", label: "Descripción", type: "textarea", full: true }
    ]
  },

  permisos: {
    title: "Permisos",
    endpoint: "permisos",
    idField: "id_permiso",
    readOnly: true,
    fields: []
  }
};

/* =========================================================
   ACCESO POR ROL
========================================================= */

const sectionsByRole = {
  SUPERADMIN: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos", "users", "roles", "permisos"
  ],

  GERENTE: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos"
  ],

  EMPLEADO: [
    "inmuebles", "clientes", "alquileres", "pagos"
  ]
};

const createByRole = {
  SUPERADMIN: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos", "users", "roles", "permisos"
  ],

  GERENTE: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos"
  ],

  EMPLEADO: [
    "clientes", "alquileres", "pagos"
  ]
};

/* =========================================================
   ESTADO GLOBAL
========================================================= */

let currentSection = "inmuebles";
let currentUser = null;
let currentRole = "";
let currentRecords = [];
let editingId = null;
let isRenderingFormFields = false;

let currentPaymentRentals = [];
let currentPaymentMethods = [];

let paymentActionMode = "create";
let selectedPaymentForDetail = null;

/* =========================================================
   INICIO
========================================================= */

document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  if (!token || !user) {
    window.location.href = "login.html";
    return;
  }

  try {
    currentUser = JSON.parse(user);
    currentRole = getCurrentRole(currentUser);

    if (!sectionsByRole[currentRole]) {
      showToast("Tu usuario no tiene un rol reconocido", "error");
      return;
    }

    configureUserInterface();
    configureNavigation();
    configureEvents();

    await loadDashboard();
    await showSection("inmuebles");

  } catch (error) {
    console.error("Error al iniciar el panel:", error);
    showToast("No se pudo iniciar el panel", "error");
  }
});

/* =========================================================
   NORMALIZAR ROL
========================================================= */

function normalizeRole(role) {
  return String(role || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase();
}

function getCurrentRole(user) {
  const roles = Array.isArray(user.roles) ? user.roles : [];
  const firstRole = roles[0] || user.role || "";

  if (typeof firstRole === "object") {
    return normalizeRole(
      firstRole.nombre_rol ||
      firstRole.nombre ||
      firstRole.rol
    );
  }

  return normalizeRole(firstRole);
}

/* =========================================================
   EVENTOS
========================================================= */

function configureEvents() {
  document.getElementById("btn-add")
    ?.addEventListener("click", openAddModal);

  const recordForm = document.getElementById("record-form");

  recordForm?.removeAttribute("onsubmit");
  recordForm?.addEventListener("submit", saveRecord);

  const searchInput = document.getElementById("search-records");

  searchInput?.removeAttribute("oninput");
  searchInput?.addEventListener("input", handleSearch);

  document.querySelectorAll("[data-logout], .btn-logout")
    .forEach(button => {
      button.removeAttribute("onclick");
      button.addEventListener("click", logout);
    });

  document.querySelectorAll("[data-close-modal], .modal-close")
    .forEach(button => {
      button.removeAttribute("onclick");
      button.addEventListener("click", closeModal);
    });

  const modal = document.getElementById("modal-record");

  modal?.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
}

/* =========================================================
   PETICIONES A LA API
========================================================= */

function getHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  };
}

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API}/${endpoint}`, {
    ...options,
    headers: {
      ...getHeaders(),
      ...(options.headers || {})
    }
  });

  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { mensaje: text };
  }

  if (!response.ok) {
    throw new Error(
      data.error ||
      data.mensaje ||
      data.message ||
      `Error HTTP ${response.status}`
    );
  }

  return data;
}

function extractRecords(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.datos)) return data.datos;
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.registros)) return data.registros;
  if (Array.isArray(data.resultado)) return data.resultado;

  return [];
}

function getCreatedPaymentId(data) {
  return (
    data?.id_pago ??
    data?.pago?.id_pago ??
    data?.data?.id_pago ??
    data?.data?.pago?.id_pago ??
    data?.resultado?.id_pago ??
    data?.registro?.id_pago ??
    null
  );
}

/* =========================================================
   INTERFAZ DEL USUARIO
========================================================= */

function configureUserInterface() {
  const userName = document.getElementById("user-name");

  if (userName) {
    userName.textContent =
      `${currentUser.nombres || ""} ${currentUser.apellidos || ""}`.trim() ||
      currentUser.nombre_usuario ||
      "Usuario";
  }

  const userRole = document.getElementById("user-role");

  if (userRole) userRole.textContent = currentRole;

  const avatar = document.getElementById("user-avatar");

  if (avatar) {
    const name = currentUser.nombres ||
      currentUser.nombre_usuario ||
      "U";

    avatar.textContent = name.charAt(0).toUpperCase();
  }
}

function configureNavigation() {
  document.querySelectorAll("[data-section]").forEach(button => {
    const section = button.dataset.section;

    if (!sectionsByRole[currentRole].includes(section)) {
      button.style.display = "none";
      return;
    }

    button.removeAttribute("onclick");

    button.addEventListener("click", () => {
      showSection(section);
    });
  });
}

/* =========================================================
   CAMBIAR DE SECCIÓN
========================================================= */

async function showSection(name) {
  if (!modules[name]) return;

  if (!sectionsByRole[currentRole]?.includes(name)) {
    showToast("No tenés permiso para acceder a esta sección", "error");
    return;
  }

  currentSection = name;
  editingId = null;
  paymentActionMode = "create";
  selectedPaymentForDetail = null;

  document.querySelectorAll("[data-section]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.section === name
    );
  });

  const topbarTitle = document.getElementById("topbar-title");
  const tableTitle = document.getElementById("table-title");

  if (topbarTitle) topbarTitle.textContent = modules[name].title;
  if (tableTitle) tableTitle.textContent = modules[name].title;

  const addButton = document.getElementById("btn-add");

  const canCreate =
    createByRole[currentRole]?.includes(name) &&
    (!modules[name].readOnly || name === "permisos");

  if (addButton) {
    addButton.style.display = canCreate ? "" : "none";
    addButton.textContent =
      name === "permisos" ? "+ Asignar permiso" : "+ Agregar";
  }

  const tableHead = document.getElementById("records-thead");
  const tableBody = document.getElementById("records-tbody");

  if (tableHead) tableHead.innerHTML = "";
  if (tableBody) tableBody.innerHTML = "";

  const search = document.getElementById("search-records");
  if (search) search.value = "";

  await loadRecords();
}

/* =========================================================
   CARGAR REGISTROS
========================================================= */

async function loadRecords() {
  try {
    if (currentSection === "permisos") {
      await loadPermissions();
      return;
    }

    const data = await apiRequest(modules[currentSection].endpoint);

    currentRecords = extractRecords(data);

    renderRecords(currentRecords);

  } catch (error) {
    console.error("Error al cargar registros:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   IDENTIFICAR REGISTROS
========================================================= */

function getRecordId(record) {
  const idField = modules[currentSection]?.idField;

  return record[idField] ??
    record.id ??
    record.id_usuario ??
    record.id_rol ??
    record.id_permiso;
}

/* =========================================================
   ESTADO DE LOS REGISTROS
========================================================= */

function isActiveRecord(record, stateField) {
  const state = record?.[stateField];

  return !record?.fecha_baja &&
    (state == null || String(state).toUpperCase() === "ACTIVO");
}

function isInactiveRecord(record, stateField) {
  const state = String(record?.[stateField] || "").toUpperCase();

  return Boolean(record?.fecha_baja) || state === "INACTIVO";
}

function canReactivateSection() {
  return [
    "inmuebles",
    "domicilios",
    "clientes",
    "propietarios",
    "users"
  ].includes(currentSection);
}

/* =========================================================
   VALIDACIONES NUMÉRICAS Y FECHA DE NACIMIENTO
========================================================= */

const INTEGER_FIELDS = [
  "cantidad_ambientes",
  "cantidad_dormitorios",
  "cantidad_banios"
];

const DIGITS_ONLY_FIELDS = [
  "nro_documento",
  "telefono",
  "numero",
  "piso",
  "departamento",
  "codigo_postal"
];

function getMaxBirthDate() {
  const today = new Date();

  const maxDate = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate()
  );

  const year = maxDate.getFullYear();
  const month = String(maxDate.getMonth() + 1).padStart(2, "0");
  const day = String(maxDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isAtLeast18(birthDate) {
  return !birthDate || birthDate <= getMaxBirthDate();
}

function sanitizeNumericValue(value, allowDecimal = false) {
  let sanitized = String(value).replace(
    allowDecimal ? /[^0-9.]/g : /[^0-9]/g,
    ""
  );

  if (allowDecimal) {
    const firstDot = sanitized.indexOf(".");

    if (firstDot !== -1) {
      sanitized =
        sanitized.slice(0, firstDot + 1) +
        sanitized.slice(firstDot + 1).replace(/\./g, "");
    }
  }

  return sanitized;
}

function configureNumericInput(input, field) {
  const isNumber = field.type === "number";
  const digitsOnly = DIGITS_ONLY_FIELDS.includes(field.name);

  if (!isNumber && !digitsOnly) return;

  const isInteger = INTEGER_FIELDS.includes(field.name);
  const allowDecimal = isNumber && !isInteger;

  input.type = "text";
  input.inputMode = allowDecimal ? "decimal" : "numeric";
  input.autocomplete = "off";

  input.addEventListener("input", () => {
    input.value = sanitizeNumericValue(
      input.value,
      allowDecimal
    );
  });
}

function configureBirthDateInput(input) {
  input.max = getMaxBirthDate();

  input.addEventListener("change", () => {
    input.setCustomValidity(
      !isAtLeast18(input.value)
        ? "La persona debe tener al menos 18 años."
        : ""
    );
  });
}

function validateNumericFields(form) {
  for (const field of modules[currentSection].fields) {
    const input = form.querySelector(`[name="${field.name}"]`);

    if (!input || input.value === "") continue;

    if (field.type === "number") {
      const value = Number(input.value);

      if (!Number.isFinite(value) || value < 0) {
        input.setCustomValidity(
          `${field.label} debe ser un número válido y no negativo.`
        );
        input.reportValidity();
        input.setCustomValidity("");
        return false;
      }

      if (
        INTEGER_FIELDS.includes(field.name) &&
        !Number.isInteger(value)
      ) {
        input.setCustomValidity(
          `${field.label} debe ser un número entero.`
        );
        input.reportValidity();
        input.setCustomValidity("");
        return false;
      }
    }

    if (
      DIGITS_ONLY_FIELDS.includes(field.name) &&
      !/^\d+$/.test(input.value)
    ) {
      input.setCustomValidity(
        `${field.label} debe contener solamente números.`
      );
      input.reportValidity();
      input.setCustomValidity("");
      return false;
    }
  }

  const birthInput = form.querySelector(
    '[name="fecha_nacimiento"]'
  );

  if (birthInput && !isAtLeast18(birthInput.value)) {
    birthInput.setCustomValidity(
      "La persona debe tener al menos 18 años."
    );
    birthInput.reportValidity();
    birthInput.setCustomValidity("");
    return false;
  }

  return true;
}

/* =========================================================
   CÁLCULOS DE PAGOS
========================================================= */

function getPaymentTotalPaid(payment) {
  const details = payment.detalle_pago || [];

  const totalCents = details.reduce((total, detail) => {
    return total + Math.round(Number(detail.monto || 0) * 100);
  }, 0);

  return totalCents / 100;
}

function getPaymentBalance(payment) {
  const totalCents = Math.round(Number(payment.monto_total || 0) * 100);
  const paidCents = Math.round(getPaymentTotalPaid(payment) * 100);

  return Math.max(0, totalCents - paidCents) / 100;
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/* =========================================================
   MOSTRAR REGISTROS
========================================================= */

function renderRecords(records) {
  const tableHead = document.getElementById("records-thead");
  const tableBody = document.getElementById("records-tbody");

  if (!tableHead || !tableBody) return;

  tableHead.innerHTML = "";
  tableBody.innerHTML = "";

  if (!records.length) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="10">No hay registros para mostrar.</td>
      </tr>
    `;
    return;
  }

  const columns = getTableColumns(records);

  tableHead.innerHTML = `
    <tr>
      ${columns.map(column => `
        <th>${escapeHTML(column.label)}</th>
      `).join("")}
      <th>Acciones</th>
    </tr>
  `;

  tableBody.innerHTML = records.map(record => `
    <tr>
      ${columns.map(column => `
        <td>${escapeHTML(getColumnValue(record, column.key))}</td>
      `).join("")}
      <td>${renderActions(record)}</td>
    </tr>
  `).join("");
}

function getTableColumns(records) {
  if (["clientes", "propietarios"].includes(currentSection)) {
    return [
      { key: "id", label: "ID" },
      { key: "persona.nombres", label: "Nombres" },
      { key: "persona.apellidos", label: "Apellidos" },
      { key: "persona.razon_social", label: "Razón social" },
      { key: "persona.nro_documento", label: "Documento" },
      { key: "persona.email", label: "Correo" },
      { key: "persona.telefono", label: "Teléfono" }
    ];
  }

  if (currentSection === "inmuebles") {
    return [
      { key: "id_inmueble", label: "ID" },
      { key: "tipo_inmueble", label: "Tipo" },
      { key: "domicilio.calle", label: "Calle" },
      { key: "domicilio.numero", label: "Número" },
      { key: "domicilio.localidad", label: "Localidad" },
      { key: "propietario.persona.apellidos", label: "Propietario" },
      { key: "precio", label: "Precio" },
      { key: "moneda", label: "Moneda" },
      { key: "estado_inmueble", label: "Estado" }
    ];
  }

  if (currentSection === "alquileres") {
    return [
      { key: "id_alquiler", label: "ID" },
      { key: "inmueble.id_inmueble", label: "Inmueble" },
      { key: "cliente.id_cliente", label: "Cliente" },
      { key: "fecha_inicio", label: "Fecha de inicio" },
      { key: "fecha_fin", label: "Fecha de finalización" },
      { key: "monto_acordado", label: "Monto" },
      { key: "estado_alquiler", label: "Estado" }
    ];
  }

  if (currentSection === "pagos") {
    return [
      { key: "id_pago", label: "ID" },
      { key: "id_alquiler", label: "Alquiler" },
      { key: "monto_total", label: "Monto total" },
      { key: "total_abonado", label: "Total abonado" },
      { key: "saldo_pendiente", label: "Saldo pendiente" },
      { key: "fecha_vencimiento", label: "Vencimiento" },
      { key: "estado_pago", label: "Estado" }
    ];
  }

  if (currentSection === "domicilios") {
    return [
      { key: "id_domicilio", label: "ID" },
      { key: "calle", label: "Calle" },
      { key: "numero", label: "Número" },
      { key: "localidad", label: "Localidad" },
      { key: "provincia", label: "Provincia" },
      { key: "tipo_domicilio", label: "Tipo" }
    ];
  }

  if (currentSection === "users") {
    return [
      { key: "id_usuario", label: "ID" },
      { key: "nombre_usuario", label: "Usuario" },
      { key: "estado_usuario", label: "Estado" },
      { key: "ultimo_acceso", label: "Último acceso" }
    ];
  }

  if (currentSection === "roles") {
    return [
      { key: "id_rol", label: "ID" },
      { key: "nombre_rol", label: "Rol" },
      { key: "descripcion", label: "Descripción" },
      { key: "estado_rol", label: "Estado" }
    ];
  }

  return Object.keys(records[0])
    .filter(key => typeof records[0][key] !== "object")
    .map(key => ({
      key,
      label: formatLabel(key)
    }));
}

function getColumnValue(record, path) {
  if (path === "id") {
    return getRecordId(record);
  }

  if (path === "total_abonado") {
    return `$ ${formatMoney(getPaymentTotalPaid(record))}`;
  }

  if (path === "saldo_pendiente") {
    return `$ ${formatMoney(getPaymentBalance(record))}`;
  }

  const value = path.split(".").reduce((object, key) => {
    return object?.[key];
  }, record);

  return formatValue(value);
}

function renderActions(record) {
  const id = getRecordId(record);

  if (id === undefined || id === null) return "";

  const isSuperadmin = currentRole === "SUPERADMIN";

  const stateFields = {
    inmuebles: "estado_inmueble",
    domicilios: "estado_domicilio",
    clientes: "estado_cliente",
    propietarios: "estado_propietario",
    users: "estado_usuario"
  };

  const stateField = stateFields[currentSection];

  const inactive = stateField
    ? isInactiveRecord(record, stateField)
    : false;

  const canEdit =
    isSuperadmin ||
    (currentRole === "GERENTE" &&
      !["users", "roles", "permisos"].includes(currentSection)) ||
    (currentRole === "EMPLEADO" &&
      ["clientes", "alquileres", "pagos"].includes(currentSection));

  const canDelete =
    isSuperadmin ||
    (currentRole === "GERENTE" &&
      !["users", "roles", "permisos"].includes(currentSection));

  const canReactivate =
    ["SUPERADMIN", "GERENTE"].includes(currentRole) &&
    canReactivateSection() &&
    inactive;

  const canAddPaymentDetail =
    currentSection === "pagos" &&
    ["SUPERADMIN", "GERENTE", "EMPLEADO"].includes(currentRole) &&
    !["PAGADO", "ANULADO"].includes(
      String(record.estado_pago).toUpperCase()
    ) &&
    getPaymentBalance(record) > 0;

  return `
    ${canEdit && !inactive ? `
      <button
        type="button"
        class="btn-edit"
        onclick="editRecord('${escapeHTML(id)}')"
      >
        Editar
      </button>
    ` : ""}

    ${canAddPaymentDetail ? `
      <button
        type="button"
        class="btn-edit"
        onclick="addPaymentDetail(${Number(id)})"
      >
        Agregar abono
      </button>
    ` : ""}

    ${canDelete && !inactive ? `
      <button
        type="button"
        class="btn-delete"
        onclick="deleteRecord('${escapeHTML(id)}')"
      >
        Eliminar
      </button>
    ` : ""}

    ${canReactivate ? `
      <button
        type="button"
        class="btn-edit"
        onclick="reactivateRecord('${escapeHTML(id)}')"
      >
        Reactivar
      </button>
    ` : ""}
  `;
}

/* =========================================================
   FORMATEAR DATOS
========================================================= */

function formatLabel(value) {
  return String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, letter => letter.toUpperCase());
}

function formatValue(value) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  if (typeof value === "boolean") {
    return value ? "Sí" : "No";
  }

  if (typeof value === "object") {
    return "-";
  }

  return String(value);
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* =========================================================
   OPCIONES PARA LOS SELECT
========================================================= */

async function getOptionsForField(field, record = {}) {

  if (field.source === "personas-usuarios") {
    const data = await apiRequest("personas/disponibles-usuario");
    const personas = extractRecords(data);

    return personas.map(persona => ({
      value: persona.id_persona,
      label:
        `${getPersonLabel(persona, `Persona ${persona.id_persona}`)} - ` +
        `${persona.tipo_documento}: ${persona.nro_documento}`
    }));
  }

  if (field.source === "personas") {
    const [clientesData, propietariosData] = await Promise.all([
      apiRequest("clientes"),
      apiRequest("propietarios")
    ]);

    const clientes = extractRecords(clientesData);
    const propietarios = extractRecords(propietariosData);

    const personas = new Map();

    [...clientes, ...propietarios].forEach(item => {
      const persona = item.persona;

      if (persona?.id_persona) {
        personas.set(persona.id_persona, persona);
      }
    });

    return [...personas.values()].map(persona => ({
      value: persona.id_persona,
      label:
        `${persona.nombres || ""} ${persona.apellidos || ""}`.trim() ||
        persona.razon_social ||
        `Persona ${persona.id_persona}`
    }));
  }

  if (field.source === "metodos-pago") {
    const data = await apiRequest("metodos-pago");

    const methods = extractRecords(data).filter(item =>
      String(item.estado_metodo).toUpperCase() === "ACTIVO"
    );

    currentPaymentMethods = methods;

    return methods.map(item => ({
      value: item.id_metodo_pago,
      label: item.nombre_metodo
    }));
  }

  const data = await apiRequest(modules[field.source].endpoint);
  let records = extractRecords(data);

  if (field.source === "domicilios") {
    const inmueblesData = await apiRequest("inmuebles");
    const inmuebles = extractRecords(inmueblesData);

    const occupied = new Set(
      inmuebles
        .filter(item =>
          String(item.id_inmueble) !== String(record.id_inmueble)
        )
        .map(item => String(item.id_domicilio))
    );

    records = records.filter(item =>
      isActiveRecord(item, "estado_domicilio") &&
      (
        !occupied.has(String(item.id_domicilio)) ||
        String(item.id_domicilio) === String(record.id_domicilio)
      )
    );

    return records.map(item => ({
      value: item.id_domicilio,
      label:
        `${item.calle || ""} ${item.numero || ""} - ${item.localidad || ""}`.trim()
    }));
  }

  if (field.source === "propietarios") {
    records = records.filter(item =>
      isActiveRecord(item, "estado_propietario") ||
      String(item.id_propietario) === String(record.id_propietario)
    );

    return records.map(item => ({
      value: item.id_propietario,
      label: getPersonLabel(item.persona, `Propietario ${item.id_propietario}`)
    }));
  }

  if (field.source === "inmuebles") {
    const alquileresData = await apiRequest("alquileres");
    const alquileres = extractRecords(alquileresData);

    const occupied = new Set(
      alquileres
        .filter(item =>
          ["PENDIENTE", "VIGENTE"].includes(
            String(item.estado_alquiler).toUpperCase()
          )
        )
        .map(item => String(item.id_inmueble))
    );

    records = records.filter(item =>
      (
        String(item.estado_inmueble).toUpperCase() === "DISPONIBLE" &&
        !item.fecha_baja &&
        !occupied.has(String(item.id_inmueble))
      ) ||
      String(item.id_inmueble) === String(record.id_inmueble)
    );

    return records.map(item => ({
      value: item.id_inmueble,
      label:
        `Inmueble ${item.id_inmueble} - ${item.tipo_inmueble || ""} - ${item.estado_inmueble || ""}`
    }));
  }

  if (field.source === "clientes") {
    records = records.filter(item =>
      isActiveRecord(item, "estado_cliente") ||
      String(item.id_cliente) === String(record.id_cliente)
    );

    return records.map(item => ({
      value: item.id_cliente,
      label: getPersonLabel(item.persona, `Cliente ${item.id_cliente}`)
    }));
  }

  if (field.source === "alquileres") {
    records = records.filter(item =>
      ["PENDIENTE", "VIGENTE"].includes(
        String(item.estado_alquiler).toUpperCase()
      ) ||
      String(item.id_alquiler) === String(record.id_alquiler)
    );

    currentPaymentRentals = records;

    return records.map(item => ({
      value: item.id_alquiler,
      label: `Alquiler ${item.id_alquiler} - ${item.estado_alquiler || ""}`
    }));
  }

  if (field.source === "roles") {
    return records.map(item => ({
      value: item.id_rol,
      label: item.nombre_rol
    }));
  }

  return records.map(item => ({
    value: item.id,
    label: item.nombre || `Registro ${item.id}`
  }));
}

function getPersonLabel(persona, fallback) {
  if (!persona) return fallback;

  return (
    `${persona.nombres || ""} ${persona.apellidos || ""}`.trim() ||
    persona.razon_social ||
    fallback
  );
}

/* =========================================================
   ABRIR FORMULARIO DE CREACIÓN
========================================================= */

async function openAddModal() {
  if (!createByRole[currentRole]?.includes(currentSection)) {
    showToast("No tenés permiso para crear registros", "error");
    return;
  }

  if (currentSection === "permisos") {
    await openPermissionModal();
    return;
  }

  editingId = null;
  paymentActionMode = "create";
  selectedPaymentForDetail = null;

  currentPaymentRentals = [];
  currentPaymentMethods = [];

  const title = document.getElementById("modal-title");
  const form = document.getElementById("record-form");

  if (title) {
    title.textContent = `Agregar ${modules[currentSection].title}`;
  }

  if (form) form.reset();

  await renderFormFields();

  document.getElementById("modal-record")?.classList.add("active");
}

/* =========================================================
   ABRIR FORMULARIO DE EDICIÓN
========================================================= */

async function editRecord(id) {
  try {
    const record = currentRecords.find(item =>
      String(getRecordId(item)) === String(id)
    );

    if (!record) {
      showToast("No se encontró el registro", "error");
      return;
    }

    paymentActionMode = "create";
    selectedPaymentForDetail = null;
    editingId = id;

    const title = document.getElementById("modal-title");

    if (title) {
      title.textContent = `Editar ${modules[currentSection].title}`;
    }

    await renderFormFields(record);

    document.getElementById("modal-record")?.classList.add("active");

  } catch (error) {
    console.error("Error al abrir el registro:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   GENERAR CAMPOS DEL FORMULARIO
========================================================= */

async function renderFormFields(record = {}) {
  if (isRenderingFormFields) return;

  isRenderingFormFields = true;

  const container = document.getElementById("record-fields");

  if (!container) {
    isRenderingFormFields = false;
    return;
  }

  try {
    container.innerHTML = "";

    let fields = [...modules[currentSection].fields];

    if (currentSection === "users" && editingId) {
      fields = fields.filter(field =>
        !["password", "id_persona"].includes(field.name)
      );
    }

    if (currentSection === "pagos" && editingId) {
      fields = fields.filter(field =>
        ["fecha_vencimiento", "observaciones"].includes(field.name)
      );
    }

    const uniqueFields = [
      ...new Map(fields.map(field => [field.name, field])).values()
    ];

    for (const field of uniqueFields) {
      const wrapper = document.createElement("div");
      wrapper.className = `field ${field.full ? "full" : ""}`;

      const label = document.createElement("label");
      label.textContent = field.label;
      label.htmlFor = `field-${field.name}`;

      let input;

      if (field.type === "textarea") {
        input = document.createElement("textarea");

      } else if (field.type === "select") {
        input = document.createElement("select");
        input.innerHTML = `<option value="">Seleccionar...</option>`;

        if (field.options) {
          field.options.forEach(option => {
            const optionElement = document.createElement("option");
            optionElement.value = option;
            optionElement.textContent = option;
            input.appendChild(optionElement);
          });

        } else if (field.source) {
          const options = await getOptionsForField(field, record);

          options.forEach(item => {
            const optionElement = document.createElement("option");
            optionElement.value = item.value;
            optionElement.textContent = item.label;
            input.appendChild(optionElement);
          });
        }

      } else {
        input = document.createElement("input");
        input.type = field.type || "text";
      }

      input.name = field.name;
      input.id = `field-${field.name}`;
      input.required = Boolean(field.required);

      configureNumericInput(input, field);

      if (field.name === "fecha_nacimiento") {
        configureBirthDateInput(input);
      }

      let value = record[field.name];

      if (value === undefined && field.name === "id_domicilio") {
        value = record.domicilio?.id_domicilio;
      }

      if (value === undefined && field.name === "id_propietario") {
        value = record.propietario?.id_propietario;
      }

      if (value === undefined && field.name === "id_cliente") {
        value = record.cliente?.id_cliente;
      }

      if (value === undefined && field.name === "id_inmueble") {
        value = record.inmueble?.id_inmueble;
      }

      if (value !== undefined && value !== null) {
        input.value = field.type === "date"
          ? String(value).slice(0, 10)
          : value;
      }

      wrapper.appendChild(label);
      wrapper.appendChild(input);
      container.appendChild(wrapper);
    }

    /* =====================================================
       CREAR PERSONA DESDE USUARIOS
    ===================================================== */

    if (currentSection === "users" && !editingId) {
      const personActions = document.createElement("div");
      personActions.className = "field full";

      personActions.innerHTML = `
        <button
          type="button"
          id="btn-create-person"
          class="btn-edit"
        >
          + Crear persona
        </button>

        <div
          id="new-person-panel"
          style="display:none; margin-top:15px; padding:15px; border:1px solid var(--border); border-radius:10px;"
        >
          <h3>Registrar nueva persona</h3>

          <div class="field">
            <label for="new-person-tipo">Tipo de persona</label>
            <select id="new-person-tipo">
              <option value="FISICA">Física</option>
              <option value="JURIDICA">Jurídica</option>
            </select>
          </div>

          <div class="field">
            <label for="new-person-document-type">Tipo de documento</label>
            <select id="new-person-document-type">
              <option value="DNI">DNI</option>
              <option value="CUIT">CUIT</option>
              <option value="CUIL">CUIL</option>
              <option value="PASAPORTE">Pasaporte</option>
              <option value="OTRO">Otro</option>
            </select>
          </div>

          <div class="field">
            <label for="new-person-document">Número de documento</label>
            <input
              type="text"
              id="new-person-document"
              maxlength="20"
              inputmode="numeric"
              required
            />
          </div>

          <div class="field" id="new-person-names-field">
            <label for="new-person-names">Nombres</label>
            <input type="text" id="new-person-names" />
          </div>

          <div class="field" id="new-person-surnames-field">
            <label for="new-person-surnames">Apellidos</label>
            <input type="text" id="new-person-surnames" />
          </div>

          <div class="field" id="new-person-business-field">
            <label for="new-person-business-name">Razón social</label>
            <input type="text" id="new-person-business-name" />
          </div>

          <div class="field">
            <label for="new-person-phone">Teléfono</label>
            <input
              type="text"
              id="new-person-phone"
              maxlength="30"
              inputmode="numeric"
            />
          </div>

          <div class="field">
            <label for="new-person-email">Correo electrónico</label>
            <input type="email" id="new-person-email" maxlength="150" />
          </div>

          <div class="field">
            <label for="new-person-birth">Fecha de nacimiento</label>
            <input type="date" id="new-person-birth" />
          </div>

          <button
            type="button"
            id="btn-save-person"
            class="btn-edit"
          >
            Guardar persona
          </button>
        </div>
      `;

      container.appendChild(personActions);

      document.getElementById("btn-create-person")
        ?.addEventListener("click", () => {
          const panel = document.getElementById("new-person-panel");

          panel.style.display =
            panel.style.display === "none" ? "grid" : "none";
        });

      function updatePersonFields() {
        const tipo = document.getElementById("new-person-tipo").value;
        const isPhysical = tipo === "FISICA";

        const namesField = document.getElementById("new-person-names-field");
        const surnamesField = document.getElementById("new-person-surnames-field");
        const businessField = document.getElementById("new-person-business-field");

        const namesInput = document.getElementById("new-person-names");
        const surnamesInput = document.getElementById("new-person-surnames");
        const businessInput = document.getElementById("new-person-business-name");

        namesField.style.display = isPhysical ? "" : "none";
        surnamesField.style.display = isPhysical ? "" : "none";
        businessField.style.display = isPhysical ? "none" : "";

        namesInput.required = isPhysical;
        surnamesInput.required = isPhysical;
        businessInput.required = !isPhysical;

        if (isPhysical) {
          businessInput.value = "";
        } else {
          namesInput.value = "";
          surnamesInput.value = "";
        }
      }

      document.getElementById("new-person-tipo")
        ?.addEventListener("change", updatePersonFields);

      updatePersonFields();

      const newPersonDocument = document.getElementById("new-person-document");
      const newPersonPhone = document.getElementById("new-person-phone");
      const newPersonBirth = document.getElementById("new-person-birth");

      newPersonDocument.addEventListener("input", () => {
        newPersonDocument.value = sanitizeNumericValue(
          newPersonDocument.value
        );
      });

      newPersonPhone.addEventListener("input", () => {
        newPersonPhone.value = sanitizeNumericValue(
          newPersonPhone.value
        );
      });

      configureBirthDateInput(newPersonBirth);

      document.getElementById("btn-save-person")
        ?.addEventListener("click", savePersonForUser);
    }

  } catch (error) {
    console.error("Error al generar los campos:", error);
    showToast("No se pudieron cargar los campos del formulario", "error");

  } finally {
    isRenderingFormFields = false;
  }
}

/* =========================================================
   CREAR PERSONA DESDE USUARIOS
========================================================= */

async function savePersonForUser() {
  const tipoPersona = document.getElementById("new-person-tipo").value;
  const tipoDocumento = document.getElementById("new-person-document-type").value;
  const documento = document.getElementById("new-person-document").value.trim();

  const nombres = document.getElementById("new-person-names").value.trim();
  const apellidos = document.getElementById("new-person-surnames").value.trim();
  const razonSocial = document.getElementById("new-person-business-name").value.trim();

  const telefono = document.getElementById("new-person-phone").value.trim();
  const email = document.getElementById("new-person-email").value.trim();
  const fechaNacimiento = document.getElementById("new-person-birth").value;

  if (!documento) {
    showToast("El número de documento es obligatorio", "error");
    return;
  }

  if (!/^\d+$/.test(documento)) {
    showToast(
      "El número de documento debe contener solamente números",
      "error"
    );
    return;
  }

  if (telefono && !/^\d+$/.test(telefono)) {
    showToast(
      "El teléfono debe contener solamente números",
      "error"
    );
    return;
  }

  if (tipoPersona === "FISICA" && !isAtLeast18(fechaNacimiento)) {
    showToast(
      "La persona debe tener al menos 18 años",
      "error"
    );
    return;
  }

  if (tipoPersona === "FISICA" && (!nombres || !apellidos)) {
    showToast("Las personas físicas necesitan nombres y apellidos", "error");
    return;
  }

  if (tipoPersona === "JURIDICA" && !razonSocial) {
    showToast("Las personas jurídicas necesitan razón social", "error");
    return;
  }

  const body = {
    tipo_persona: tipoPersona,
    tipo_documento: tipoDocumento,
    nro_documento: documento,
    nombres: tipoPersona === "FISICA" ? nombres : null,
    apellidos: tipoPersona === "FISICA" ? apellidos : null,
    razon_social: tipoPersona === "JURIDICA" ? razonSocial : null,
    telefono: telefono || null,
    email: email || null,
    fecha_nacimiento: tipoPersona === "FISICA"
      ? (fechaNacimiento || null)
      : null
  };

  const saveButton = document.getElementById("btn-save-person");

  try {
    saveButton.disabled = true;
    saveButton.textContent = "Guardando...";

    const response = await apiRequest("personas", {
      method: "POST",
      body: JSON.stringify(body)
    });

    const persona = response.persona;

    if (!persona?.id_persona) {
      throw new Error(
        "La persona se creó, pero no se recibió su identificador"
      );
    }

    const data = await apiRequest("personas/disponibles-usuario");
    const personas = extractRecords(data);

    const select = document.getElementById("field-id_persona");

    if (!select) {
      throw new Error("No se encontró el selector de personas");
    }

    select.innerHTML = `<option value="">Seleccionar...</option>`;

    personas.forEach(item => {
      const option = document.createElement("option");

      option.value = item.id_persona;
      option.textContent =
        `${getPersonLabel(item, `Persona ${item.id_persona}`)} - ` +
        `${item.tipo_documento}: ${item.nro_documento}`;

      select.appendChild(option);
    });

    select.value = String(persona.id_persona);

    document.getElementById("new-person-panel").style.display = "none";

    showToast("Persona creada y seleccionada correctamente");

  } catch (error) {
    console.error("Error al crear persona:", error);
    showToast(error.message, "error");

  } finally {
    if (saveButton) {
      saveButton.disabled = false;
      saveButton.textContent = "Guardar persona";
    }
  }
}

/* =========================================================
   AGREGAR ABONO A UN PAGO EXISTENTE
========================================================= */

async function addPaymentDetail(id) {
  try {
    const payment = currentRecords.find(item =>
      Number(item.id_pago) === Number(id)
    );

    if (!payment) {
      showToast("No se encontró el pago", "error");
      return;
    }

    const balance = getPaymentBalance(payment);

    if (balance <= 0) {
      showToast("Este pago no tiene saldo pendiente", "error");
      return;
    }

    if (["PAGADO", "ANULADO"].includes(
      String(payment.estado_pago).toUpperCase()
    )) {
      showToast("Este pago no admite nuevos abonos", "error");
      return;
    }

    selectedPaymentForDetail = payment;
    paymentActionMode = "detail";
    editingId = null;

    const title = document.getElementById("modal-title");
    const container = document.getElementById("record-fields");

    title.textContent = `Agregar abono al pago #${payment.id_pago}`;

    container.innerHTML = `
      <div class="field full">
        <label>Pago seleccionado</label>
        <input
          type="text"
          value="Pago #${payment.id_pago} - Alquiler #${payment.id_alquiler}"
          disabled
        />
      </div>

      <div class="field">
        <label>Monto total</label>
        <input type="text" value="$ ${formatMoney(payment.monto_total)}" disabled />
      </div>

      <div class="field">
        <label>Total abonado</label>
        <input type="text" value="$ ${formatMoney(getPaymentTotalPaid(payment))}" disabled />
      </div>

      <div class="field full">
        <label>Saldo pendiente</label>
        <input type="text" value="$ ${formatMoney(balance)}" disabled />
      </div>

      <div class="field">
        <label for="field-id_metodo_pago">Método de pago</label>
        <select id="field-id_metodo_pago" name="id_metodo_pago" required>
          <option value="">Cargando métodos...</option>
        </select>
      </div>

      <div class="field">
        <label for="field-monto_abono">Importe del abono</label>
        <input
          type="text"
          inputmode="decimal"
          id="field-monto_abono"
          name="monto_abono"
          required
        />
      </div>

      <div class="field full">
        <label for="field-descripcion_abono">Descripción</label>
        <textarea id="field-descripcion_abono" name="descripcion_abono" maxlength="255"></textarea>
      </div>

      <div class="field full">
        <label for="field-referencia_operacion">Referencia de operación</label>
        <input
          type="text"
          id="field-referencia_operacion"
          name="referencia_operacion"
          maxlength="100"
        />
      </div>
    `;

    const amountInput = document.getElementById("field-monto_abono");

    amountInput.addEventListener("input", () => {
      amountInput.value = sanitizeNumericValue(
        amountInput.value,
        true
      );
    });

    const methodsData = await apiRequest("metodos-pago");

    currentPaymentMethods = extractRecords(methodsData).filter(item =>
      String(item.estado_metodo).toUpperCase() === "ACTIVO"
    );

    const methodSelect = document.getElementById("field-id_metodo_pago");

    methodSelect.innerHTML =
      `<option value="">Seleccionar método...</option>`;

    currentPaymentMethods.forEach(method => {
      const option = document.createElement("option");
      option.value = method.id_metodo_pago;
      option.textContent = method.nombre_metodo;
      methodSelect.appendChild(option);
    });

    document.getElementById("modal-record")?.classList.add("active");

  } catch (error) {
    paymentActionMode = "create";
    selectedPaymentForDetail = null;

    console.error("Error al abrir el formulario de abono:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   GUARDAR REGISTROS
========================================================= */

async function saveRecord(event) {
  event.preventDefault();

  if (currentSection === "permisos") {
    await assignPermission();
    return;
  }

  const form = document.getElementById("record-form");

  if (!form.reportValidity()) return;

  if (!validateNumericFields(form)) return;

  const formData = new FormData(form);
  const body = {};

  for (const [key, value] of formData.entries()) {
    if (value !== "") body[key] = value;
  }

  for (const field of modules[currentSection].fields) {
    if (
      field.type === "number" &&
      body[field.name] !== undefined
    ) {
      body[field.name] = Number(body[field.name]);
    }
  }

  if (currentSection === "users") {
    if (body.id_persona !== undefined) {
      body.id_persona = Number(body.id_persona);
    }

    if (body.id_rol !== undefined) {
      body.id_rol = Number(body.id_rol);
    }
  }

  if (currentSection === "users" && editingId) {
    delete body.password;
    delete body.id_persona;
  }

  const endpoint = modules[currentSection].endpoint;

  /* =====================================================
     PAGOS
  ===================================================== */

  if (currentSection === "pagos") {

    if (paymentActionMode === "detail") {
      const idMetodo = Number(body.id_metodo_pago);
      const montoAbono = Number(body.monto_abono);

      if (!selectedPaymentForDetail) {
        showToast("No se encontró el pago seleccionado", "error");
        return;
      }

      if (!idMetodo || !Number.isFinite(montoAbono) || montoAbono <= 0) {
        showToast("Completá el método y el importe del abono", "error");
        return;
      }

      const saldo = getPaymentBalance(selectedPaymentForDetail);

      if (montoAbono > saldo) {
        showToast("El abono supera el saldo pendiente", "error");
        return;
      }

      try {
        await apiRequest(
          `pagos/${selectedPaymentForDetail.id_pago}/detalles`,
          {
            method: "POST",
            body: JSON.stringify({
              id_metodo_pago: idMetodo,
              monto: montoAbono,
              descripcion: body.descripcion_abono || null,
              referencia_operacion: body.referencia_operacion || null
            })
          }
        );

        showToast("Abono registrado correctamente");

        closeModal();
        await loadRecords();
        await loadDashboard();

      } catch (error) {
        console.error("Error al registrar el abono:", error);
        showToast(error.message, "error");
      }

      return;
    }

    if (editingId) {
      const updateBody = {
        fecha_vencimiento: body.fecha_vencimiento || null,
        observaciones: body.observaciones || null
      };

      try {
        await apiRequest(`${endpoint}/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(updateBody)
        });

        showToast("Pago actualizado correctamente");

        closeModal();
        await loadRecords();
        await loadDashboard();

      } catch (error) {
        console.error("Error al actualizar el pago:", error);
        showToast(error.message, "error");
      }

      return;
    }

    const idAlquiler = Number(body.id_alquiler);
    const montoTotal = Number(body.monto_total);
    const idMetodoPago = Number(body.id_metodo_pago);
    const montoAbono = Number(body.monto_abono);

    if (!idAlquiler || !idMetodoPago) {
      showToast("Seleccioná un alquiler y un método de pago", "error");
      return;
    }

    if (!Number.isFinite(montoTotal) || montoTotal <= 0) {
      showToast("El monto total debe ser mayor que cero", "error");
      return;
    }

    if (!Number.isFinite(montoAbono) || montoAbono <= 0) {
      showToast("El monto del abono debe ser mayor que cero", "error");
      return;
    }

    if (montoAbono > montoTotal) {
      showToast("El abono no puede superar el monto total", "error");
      return;
    }

    const alquiler = currentPaymentRentals.find(item =>
      String(item.id_alquiler) === String(idAlquiler)
    );

    if (!alquiler) {
      showToast("El alquiler seleccionado ya no está disponible", "error");
      return;
    }

    const metodo = currentPaymentMethods.find(item =>
      String(item.id_metodo_pago) === String(idMetodoPago)
    );

    if (!metodo) {
      showToast("El método de pago seleccionado no está activo", "error");
      return;
    }

    const paymentBody = {
      id_alquiler: idAlquiler,
      monto_total: montoTotal,
      fecha_vencimiento: body.fecha_vencimiento || null,
      observaciones: body.observaciones || null
    };

    try {
      const createdPayment = await apiRequest("pagos", {
        method: "POST",
        body: JSON.stringify(paymentBody)
      });

      const paymentId = getCreatedPaymentId(createdPayment);

      if (!paymentId) {
        showToast(
          "El pago se creó, pero no se pudo obtener su identificador. Verificá el registro antes de volver a intentarlo.",
          "error"
        );

        closeModal();
        await loadRecords();
        await loadDashboard();
        return;
      }

      const detailBody = {
        id_metodo_pago: idMetodoPago,
        monto: montoAbono,
        descripcion: body.descripcion_abono || null,
        referencia_operacion: body.referencia_operacion || null
      };

      try {
        await apiRequest(`pagos/${paymentId}/detalles`, {
          method: "POST",
          body: JSON.stringify(detailBody)
        });

        showToast("Pago y primer abono registrados correctamente");

      } catch (detailError) {
        console.error("Error al registrar el primer abono:", detailError);

        showToast(
          `El pago se creó, pero falló el registro del abono: ${detailError.message}. Podés agregarlo después desde el botón Agregar abono.`,
          "error"
        );
      }

      closeModal();
      await loadRecords();
      await loadDashboard();

    } catch (error) {
      console.error("Error al crear el pago:", error);
      showToast(error.message, "error");
    }

    return;
  }

  /* =====================================================
     RESTO DE LOS MÓDULOS
  ===================================================== */

  try {
    if (editingId) {
      await apiRequest(`${endpoint}/${editingId}`, {
        method: "PATCH",
        body: JSON.stringify(body)
      });

      showToast("Registro actualizado correctamente");

    } else {
      await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(body)
      });

      showToast("Registro creado correctamente");
    }

    closeModal();

    await loadRecords();
    await loadDashboard();

  } catch (error) {
    console.error("Error al guardar:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   ELIMINAR REGISTROS
========================================================= */

async function deleteRecord(id) {
  if (currentRole !== "SUPERADMIN" && currentRole !== "GERENTE") {
    showToast("No tenés permiso para eliminar registros", "error");
    return;
  }

  const confirmed = confirm(
    `¿Estás seguro de que querés eliminar este registro de ${modules[currentSection].title}?`
  );

  if (!confirmed) return;

  try {
    await apiRequest(`${modules[currentSection].endpoint}/${id}`, {
      method: "DELETE"
    });

    showToast("Registro eliminado correctamente");

    await loadRecords();
    await loadDashboard();

  } catch (error) {
    console.error("Error al eliminar:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   REACTIVAR REGISTROS
========================================================= */

async function reactivateRecord(id) {
  if (!["SUPERADMIN", "GERENTE"].includes(currentRole)) {
    showToast("No tenés permiso para reactivar registros", "error");
    return;
  }

  if (!canReactivateSection()) {
    showToast("Este módulo no permite reactivar registros", "error");
    return;
  }

  const endpoints = {
    inmuebles: {
      url: `inmuebles/${id}/reactivar`,
      method: "POST"
    },

    domicilios: {
      url: `domicilios/${id}/reactivar`,
      method: "POST"
    },

    clientes: {
      url: `clientes/${id}`,
      method: "PATCH",
      body: {
        estado_cliente: "ACTIVO"
      }
    },

    propietarios: {
      url: `propietarios/${id}`,
      method: "PATCH",
      body: {
        estado_propietario: "ACTIVO"
      }
    },

    users: {
      url: `user/${id}`,
      method: "PATCH",
      body: {
        estado_usuario: "ACTIVO"
      }
    }
  };

  const config = endpoints[currentSection];

  if (!config) {
    showToast(
      "No existe una operación de reactivación para este módulo",
      "error"
    );
    return;
  }

  const confirmed = confirm(
    `¿Querés reactivar este registro de ${modules[currentSection].title}?`
  );

  if (!confirmed) return;

  try {
    await apiRequest(config.url, {
      method: config.method,
      ...(config.body
        ? { body: JSON.stringify(config.body) }
        : {})
    });

    showToast("Registro reactivado correctamente");

    await loadRecords();
    await loadDashboard();

  } catch (error) {
    console.error("Error al reactivar el registro:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   PERMISOS: ABRIR FORMULARIO
========================================================= */

async function openPermissionModal() {
  const container = document.getElementById("record-fields");
  const title = document.getElementById("modal-title");

  if (!container) return;

  if (title) title.textContent = "Asignar permiso a un rol";

  container.innerHTML = `
    <div class="field">
      <label for="permission-role">Rol</label>
      <select id="permission-role" required>
        <option value="">Cargando roles...</option>
      </select>
    </div>

    <div class="field">
      <label for="permission-permission">Permiso</label>
      <select id="permission-permission" required>
        <option value="">Cargando permisos...</option>
      </select>
    </div>
  `;

  document.getElementById("modal-record")?.classList.add("active");

  try {
    const [rolesData, permissionsData] = await Promise.all([
      apiRequest("roles"),
      apiRequest("permisos")
    ]);

    const roles = extractRecords(rolesData);
    const permissions = extractRecords(permissionsData);

    const roleSelect = document.getElementById("permission-role");
    const permissionSelect = document.getElementById("permission-permission");

    roleSelect.innerHTML = `<option value="">Seleccionar rol...</option>`;

    roles.forEach(role => {
      const option = document.createElement("option");
      option.value = role.id_rol;
      option.textContent = role.nombre_rol;
      roleSelect.appendChild(option);
    });

    permissionSelect.innerHTML =
      `<option value="">Seleccionar permiso...</option>`;

    permissions.forEach(permission => {
      const option = document.createElement("option");
      option.value = permission.id_permiso;
      option.textContent =
        permission.nombre_permiso ||
        permission.codigo_permiso ||
        `Permiso ${permission.id_permiso}`;

      permissionSelect.appendChild(option);
    });

  } catch (error) {
    console.error("Error al cargar opciones de permisos:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   PERMISOS: ASIGNAR
========================================================= */

async function assignPermission() {
  const roleId = document.getElementById("permission-role")?.value;
  const permissionId = document.getElementById("permission-permission")?.value;

  if (!roleId || !permissionId) {
    showToast("Seleccioná un rol y un permiso", "error");
    return;
  }

  try {
    await apiRequest(`roles/${roleId}/permisos`, {
      method: "POST",
      body: JSON.stringify({
        id_permiso: Number(permissionId)
      })
    });

    showToast("Permiso asignado correctamente");

    closeModal();
    await loadPermissions();

  } catch (error) {
    console.error("Error al asignar permiso:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   PERMISOS: CONSULTAR
========================================================= */

async function loadPermissions() {
  const container = document.getElementById("records-tbody");
  const head = document.getElementById("records-thead");

  if (!container || !head) return;

  try {
    const rolesData = await apiRequest("roles");
    const roles = extractRecords(rolesData);

    head.innerHTML = `
      <tr>
        <th>Rol</th>
        <th>Permisos asignados</th>
      </tr>
    `;

    let rows = "";

    for (const role of roles) {
      const data = await apiRequest(
        `roles/${role.id_rol}/permisos`
      );

      const permissions = extractRecords(data);

      rows += `
        <tr>
          <td>${escapeHTML(role.nombre_rol)}</td>
          <td>
            ${
              permissions.map(permission =>
                escapeHTML(
                  permission.nombre_permiso ||
                  permission.codigo_permiso ||
                  ""
                )
              ).join(", ") || "Sin permisos asignados"
            }
          </td>
        </tr>
      `;
    }

    container.innerHTML = rows || `
      <tr>
        <td colspan="2">No hay permisos asignados.</td>
      </tr>
    `;

  } catch (error) {
    console.error("Error al consultar permisos:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   BUSCADOR
========================================================= */

function handleSearch(event) {
  const search = event.target.value.toLowerCase().trim();

  const filtered = currentRecords.filter(record => {
    const values = [];

    function collectValues(object) {
      if (!object || typeof object !== "object") return;

      Object.values(object).forEach(value => {
        if (value && typeof value === "object") {
          collectValues(value);
        } else {
          values.push(String(value ?? ""));
        }
      });
    }

    collectValues(record);

    return values.some(value =>
      value.toLowerCase().includes(search)
    );
  });

  renderRecords(filtered);
}

/* =========================================================
   ESTADÍSTICAS
========================================================= */

async function loadDashboard() {
  const endpoints = [
    { endpoint: "inmuebles", element: "stat-inmuebles" },
    { endpoint: "clientes", element: "stat-clientes" },
    { endpoint: "alquileres", element: "stat-alquileres" },
    { endpoint: "pagos", element: "stat-pagos" }
  ];

  for (const item of endpoints) {
    try {
      const data = await apiRequest(item.endpoint);
      const records = extractRecords(data);

      const element = document.getElementById(item.element);

      if (element) {
        element.textContent = records.length;
      }

    } catch (error) {
      console.error(`Error al cargar ${item.endpoint}:`, error);
    }
  }
}

/* =========================================================
   CERRAR MODAL
========================================================= */

function closeModal() {
  document.getElementById("modal-record")?.classList.remove("active");

  document.getElementById("record-form")?.reset();

  const fields = document.getElementById("record-fields");

  if (fields) fields.innerHTML = "";

  editingId = null;
  paymentActionMode = "create";
  selectedPaymentForDetail = null;
}

/* =========================================================
   NOTIFICACIONES
========================================================= */

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");

  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

/* =========================================================
   CERRAR SESIÓN
========================================================= */

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "login.html";
}

