
const API = "http://localhost:3000/api";

/* =====================================================
   ESTADO DE LA PANTALLA
===================================================== */

let currentSection = "clientes";
let currentRecords = [];
let editingRecord = null;

let availableProperties = [];
let activeClients = [];

let availableRentals = [];
let activePaymentMethods = [];

let paymentActionMode = "create";
let selectedPaymentForDetail = null;

/* =====================================================
   VALIDACIONES NUMÉRICAS Y EDAD
===================================================== */

// Campos que solamente admiten dígitos.
const DIGITS_ONLY_FIELDS = [
  "nro_documento",
  "telefono",
  "numero",
  "piso",
  "departamento",
  "codigo_postal"
];

// Campos que deben ser números enteros.
const INTEGER_FIELDS = [
  "cantidad_ambientes",
  "cantidad_dormitorios",
  "cantidad_banios"
];

// Calcula la fecha máxima para una persona de 18 años.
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

// Comprueba que la fecha corresponda a una persona de al menos 18 años.
function isAtLeast18(dateValue) {
  if (!dateValue) return true;

  const date = String(dateValue).slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsedDate = new Date(`${date}T00:00:00`);

  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  ) {
    return false;
  }

  return date <= getMaxBirthDate();
}

// Configura campos que solamente admiten dígitos.
function configureDigitsOnlyInput(input) {
  if (!input) return;

  input.type = "text";
  input.inputMode = "numeric";
  input.pattern = "[0-9]*";
  input.dataset.numericKind = "digits";

  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "");
  });
}

// Configura campos numéricos enteros o decimales.
function configureDecimalInput(input, integerOnly = false) {
  if (!input) return;

  input.type = "text";
  input.inputMode = integerOnly ? "numeric" : "decimal";

  input.dataset.numericKind = integerOnly
    ? "integer"
    : "decimal";

  input.addEventListener("input", () => {
    let value = input.value.replace(/,/g, ".");

    // Eliminar caracteres que no sean números o puntos.
    value = value.replace(/[^\d.]/g, "");

    // Permitir solamente un punto decimal.
    const parts = value.split(".");

    if (parts.length > 2) {
      value = parts[0] + "." + parts.slice(1).join("");
    }

    // Los campos enteros no admiten decimales.
    if (integerOnly) {
      value = value.replace(/\./g, "");
    }

    input.value = value;
  });
}

// Configura el límite de edad en la fecha de nacimiento.
function configureBirthDateInput(input) {
  if (!input) return;

  input.max = getMaxBirthDate();

  input.addEventListener("change", () => {
    if (!input.value) {
      input.setCustomValidity("");
      return;
    }

    if (!isAtLeast18(input.value)) {
      input.setCustomValidity(
        "La persona debe tener al menos 18 años cumplidos."
      );

      input.reportValidity();
      input.value = "";
    } else {
      input.setCustomValidity("");
    }
  });
}

// Aplica las validaciones a los campos del formulario.
function configureNumericFields(container) {
  if (!container) return;

  container.querySelectorAll("input").forEach(input => {
    const name = input.name;

    if (input.type === "number") {
      configureDecimalInput(
        input,
        INTEGER_FIELDS.includes(name)
      );

      return;
    }

    if (DIGITS_ONLY_FIELDS.includes(name)) {
      configureDigitsOnlyInput(input);
    }
  });

  configureBirthDateInput(
    container.querySelector('[name="fecha_nacimiento"]')
  );
}

// Comprueba nuevamente los valores antes de guardar.
function validateNumericFields(formElement) {
  const inputs = formElement.querySelectorAll("input");

  for (const input of inputs) {
    const value = input.value.trim();

    if (!value) continue;

    if (input.name === "fecha_nacimiento") {
      if (!isAtLeast18(value)) {
        throw new Error(
          "La fecha de nacimiento debe corresponder a una persona de al menos 18 años."
        );
      }
    }

    if (input.dataset.numericKind === "digits") {
      if (!/^\d+$/.test(value)) {
        throw new Error(
          `El campo ${input.name.replace(/_/g, " ")} solamente admite números.`
        );
      }
    }

    if (input.dataset.numericKind === "integer") {
      if (!/^\d+$/.test(value)) {
        throw new Error(
          `El campo ${input.name.replace(/_/g, " ")} debe contener un número entero.`
        );
      }
    }

    if (input.dataset.numericKind === "decimal") {
      if (!/^\d+(\.\d+)?$/.test(value)) {
        throw new Error(
          `El campo ${input.name.replace(/_/g, " ")} contiene un número inválido.`
        );
      }

      if (!Number.isFinite(Number(value)) || Number(value) < 0) {
        throw new Error(
          `El campo ${input.name.replace(/_/g, " ")} debe ser un número válido y no negativo.`
        );
      }
    }
  }

  return true;
}

/* =====================================================
   CONFIGURACIÓN DE SECCIONES
===================================================== */

const sections = {
  clientes: {
    title: "Clientes",
    description: "Listado de clientes registrados.",
    endpoint: "/clientes",
    idField: "id_cliente",
    fields: [
      {
        name: "tipo_persona",
        label: "Tipo de persona",
        type: "select",
        options: ["FISICA", "JURIDICA"],
        required: true
      },
      {
        name: "tipo_documento",
        label: "Tipo de documento",
        type: "select",
        options: ["DNI", "CUIT", "CUIL", "PASAPORTE", "OTRO"],
        required: true
      },
      {
        name: "nro_documento",
        label: "Número de documento",
        required: true
      },
      { name: "nombres", label: "Nombres" },
      { name: "apellidos", label: "Apellidos" },
      { name: "razon_social", label: "Razón social" },
      {
        name: "email",
        label: "Correo electrónico",
        type: "email"
      },
      { name: "telefono", label: "Teléfono" },
      {
        name: "fecha_nacimiento",
        label: "Fecha de nacimiento",
        type: "date"
      }
    ]
  },

  alquileres: {
    title: "Alquileres",
    description: "Listado de alquileres registrados.",
    endpoint: "/alquileres",
    idField: "id_alquiler",
    fields: [
      {
        name: "id_inmueble",
        label: "Inmueble disponible",
        type: "select",
        options: [],
        required: true
      },
      {
        name: "id_cliente",
        label: "Cliente",
        type: "select",
        options: [],
        required: true
      },
      {
        name: "fecha_inicio",
        label: "Fecha de inicio",
        type: "date",
        required: true
      },
      {
        name: "fecha_fin",
        label: "Fecha de finalización",
        type: "date"
      },
      {
        name: "monto_acordado",
        label: "Monto acordado",
        type: "number",
        required: true
      },
      {
        name: "moneda",
        label: "Moneda",
        type: "select",
        options: ["ARS", "USD"],
        required: true
      },
      {
        name: "frecuencia_pago",
        label: "Frecuencia de pago",
        type: "select",
        options: [
          "MENSUAL",
          "QUINCENAL",
          "SEMANAL",
          "DIARIA"
        ],
        required: true
      },
      {
        name: "observaciones",
        label: "Observaciones",
        type: "textarea",
        full: true
      }
    ]
  },

  pagos: {
    title: "Pagos",
    description: "Listado de pagos registrados.",
    endpoint: "/pagos",
    idField: "id_pago",
    fields: [
      {
        name: "id_alquiler",
        label: "Alquiler",
        type: "select",
        options: [],
        required: true
      },
      {
        name: "monto_total",
        label: "Monto total del pago",
        type: "number",
        required: true
      },
      {
        name: "fecha_vencimiento",
        label: "Fecha de vencimiento",
        type: "date",
        required: true
      },
      {
        name: "observaciones",
        label: "Observaciones",
        type: "textarea",
        full: true
      },
      {
        name: "id_metodo_pago",
        label: "Método de pago",
        type: "select",
        options: [],
        required: true
      },
      {
        name: "monto_abono",
        label: "Monto del primer abono",
        type: "number",
        required: true
      },
      {
        name: "descripcion_abono",
        label: "Descripción del abono",
        type: "textarea",
        required: true,
        full: true
      },
      {
        name: "referencia_operacion",
        label: "Referencia de operación",
        type: "text"
      }
    ]
  }
};

/* =====================================================
   CAMPOS PARA AGREGAR OTRO ABONO
===================================================== */

const paymentDetailFields = [
  {
    name: "id_metodo_pago",
    label: "Método de pago",
    type: "select",
    options: [],
    required: true
  },
  {
    name: "monto_abono",
    label: "Monto del nuevo abono",
    type: "number",
    required: true
  },
  {
    name: "descripcion_abono",
    label: "Descripción del abono",
    type: "textarea",
    full: true
  },
  {
    name: "referencia_operacion",
    label: "Referencia de operación",
    type: "text"
  }
];

/* =====================================================
   INICIO
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const user = getCurrentUser();

  if (!token || !user) {
    window.location.href = "login.html";
    return;
  }

  const roles = getUserRoles(user);

  const isEmployee = roles.some(role =>
    normalizeRole(role) === "EMPLEADO"
  );

  if (!isEmployee) {
    showToast("Esta pantalla es exclusiva para empleados.");

    setTimeout(() => {
      window.location.href = "login.html";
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
    (user.nombres || user.nombre_usuario || "E")
      .charAt(0)
      .toUpperCase();

  document
    .getElementById("record-form")
    .addEventListener("submit", saveRecord);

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

  window.location.href = "login.html";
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

  const responseText = await response.text();

  let data = null;

  try {
    data = responseText ? JSON.parse(responseText) : null;
  } catch {
    data = responseText;
  }

  if (response.status === 401 || response.status === 403) {
    if (response.status === 401) {
      logout();
    }

    throw new Error(
      data?.mensaje ||
      data?.message ||
      data?.error ||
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

/* =====================================================
   EXTRAER REGISTROS DE LA RESPUESTA
===================================================== */

function extractRecords(data) {
  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.datos)) return data.datos;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.registros)) return data.registros;

  if (Array.isArray(data?.inmuebles)) return data.inmuebles;
  if (Array.isArray(data?.clientes)) return data.clientes;
  if (Array.isArray(data?.alquileres)) return data.alquileres;
  if (Array.isArray(data?.pagos)) return data.pagos;

  return [];
}

/* =====================================================
   CARGAR OPCIONES PARA REGISTRAR ALQUILERES
===================================================== */

async function loadRentalOptions(record = null) {
  const [
    inmueblesResponse,
    clientesResponse,
    alquileresResponse
  ] = await Promise.all([
    apiRequest("/inmuebles"),
    apiRequest("/clientes"),
    apiRequest("/alquileres")
  ]);

  const inmuebles = extractRecords(inmueblesResponse);
  const clientes = extractRecords(clientesResponse);
  const alquileres = extractRecords(alquileresResponse);

  const inmueblesOcupados = new Set(
    alquileres
      .filter(alquiler =>
        ["PENDIENTE", "VIGENTE"].includes(
          String(alquiler.estado_alquiler || "").toUpperCase()
        )
      )
      .map(alquiler => Number(alquiler.id_inmueble))
  );

  availableProperties = inmuebles
    .filter(inmueble =>
      inmueble.estado_inmueble === "DISPONIBLE" &&
      !inmueble.fecha_baja &&
      !inmueblesOcupados.has(Number(inmueble.id_inmueble))
    )
    .map(inmueble => {
      const domicilio = inmueble.domicilio || {};

      const direccion = [
        domicilio.calle,
        domicilio.numero
      ].filter(Boolean).join(" ");

      const ubicacion = [
        domicilio.localidad,
        domicilio.provincia
      ].filter(Boolean).join(", ");

      const descripcion = [
        inmueble.tipo_inmueble,
        direccion,
        ubicacion
      ].filter(Boolean).join(" - ");

      const precio = inmueble.precio != null
        ? `$${inmueble.precio} ${inmueble.moneda || ""}`
        : "";

      return {
        value: inmueble.id_inmueble,
        label: `Inmueble #${inmueble.id_inmueble} - ${descripcion} ${precio}`
      };
    });

  activeClients = clientes
    .filter(cliente =>
      cliente.estado_cliente === "ACTIVO" &&
      !cliente.fecha_baja &&
      !cliente.persona?.fecha_baja
    )
    .map(cliente => {
      const persona = cliente.persona || {};

      const nombre = persona.tipo_persona === "JURIDICA"
        ? persona.razon_social
        : `${persona.nombres || ""} ${persona.apellidos || ""}`.trim();

      const documento = persona.nro_documento
        ? ` - DNI/CUIT: ${persona.nro_documento}`
        : "";

      return {
        value: cliente.id_cliente,
        label: `Cliente #${cliente.id_cliente} - ${nombre || "Sin nombre"}${documento}`
      };
    });

  if (record) {
    const inmuebleActual = record.id_inmueble;
    const clienteActual = record.id_cliente;

    if (
      inmuebleActual != null &&
      !availableProperties.some(item =>
        Number(item.value) === Number(inmuebleActual)
      )
    ) {
      availableProperties.push({
        value: inmuebleActual,
        label: `Inmueble #${inmuebleActual} - Inmueble del alquiler actual`
      });
    }

    if (
      clienteActual != null &&
      !activeClients.some(item =>
        Number(item.value) === Number(clienteActual)
      )
    ) {
      const persona = record.cliente?.persona || {};

      const nombre = persona.tipo_persona === "JURIDICA"
        ? persona.razon_social
        : `${persona.nombres || ""} ${persona.apellidos || ""}`.trim();

      activeClients.push({
        value: clienteActual,
        label: `Cliente #${clienteActual} - ${nombre || "Cliente actual"}`
      });
    }
  }

  sections.alquileres.fields.find(
    field => field.name === "id_inmueble"
  ).options = availableProperties;

  sections.alquileres.fields.find(
    field => field.name === "id_cliente"
  ).options = activeClients;
}

/* =====================================================
   CARGAR OPCIONES PARA REGISTRAR PAGOS
===================================================== */

async function loadPaymentOptions() {
  const [
    alquileresResponse,
    metodosResponse
  ] = await Promise.all([
    apiRequest("/alquileres"),
    apiRequest("/metodos-pago")
  ]);

  const alquileres = extractRecords(alquileresResponse);
  const metodos = extractRecords(metodosResponse);

  availableRentals = alquileres
    .filter(alquiler =>
      ["PENDIENTE", "VIGENTE"].includes(
        String(alquiler.estado_alquiler || "").toUpperCase()
      )
    )
    .map(alquiler => {
      const persona = alquiler.cliente?.persona || {};

      const nombreCliente =
        persona.tipo_persona === "JURIDICA"
          ? persona.razon_social
          : `${persona.nombres || ""} ${persona.apellidos || ""}`.trim();

      const cliente = nombreCliente ||
        `Cliente #${alquiler.id_cliente}`;

      return {
        value: alquiler.id_alquiler,
        label:
          `Alquiler #${alquiler.id_alquiler} - ` +
          `Inmueble #${alquiler.id_inmueble} - ` +
          `${cliente} - ` +
          `${alquiler.estado_alquiler}`
      };
    });

  activePaymentMethods = metodos
    .filter(metodo =>
      metodo.estado_metodo === "ACTIVO"
    )
    .map(metodo => ({
      value: metodo.id_metodo_pago,
      label: metodo.nombre_metodo
    }));

  sections.pagos.fields.find(
    field => field.name === "id_alquiler"
  ).options = availableRentals;

  sections.pagos.fields.find(
    field => field.name === "id_metodo_pago"
  ).options = activePaymentMethods;

  paymentDetailFields.find(
    field => field.name === "id_metodo_pago"
  ).options = activePaymentMethods;
}

/* =====================================================
   CAMBIO DE SECCIÓN
===================================================== */

function showSection(section) {
  if (!sections[section]) return;

  currentSection = section;
  editingRecord = null;
  paymentActionMode = "create";
  selectedPaymentForDetail = null;

  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.section === section
    );
  });

  const config = sections[section];

  document.getElementById("section-title").textContent =
    config.title;

  document.getElementById("section-description").textContent =
    config.description;

  document.getElementById("btn-create").textContent =
    `+ Nuevo ${singular(section)}`;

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
      <td colspan="10" class="empty-cell">
        Cargando información...
      </td>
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

  const search = document
    .getElementById("search-input")
    .value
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
      ${columns.map(column => `
        <th>${escapeHTML(column.label)}</th>
      `).join("")}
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

      const paymentActions = currentSection === "pagos"
        ? `
          ${
            !["PAGADO", "ANULADO"].includes(
              String(record.estado_pago || "").toUpperCase()
            )
              ? `
                <button
                  class="btn-edit"
                  data-payment-id="${escapeHTML(id)}"
                >
                  + Abonar
                </button>
              `
              : ""
          }
        `
        : "";

      return `
        <tr>
          ${columns.map(column => `
            <td>
              ${escapeHTML(
                formatColumnValue(record, column)
              )}
            </td>
          `).join("")}

          <td>
            <button
              class="btn-edit"
              data-edit-id="${escapeHTML(id)}"
            >
              Editar
            </button>

            ${paymentActions}
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-edit-id]").forEach(button => {
      button.addEventListener("click", () => {
        const record = currentRecords.find(item =>
          String(item[config.idField]) === button.dataset.editId
        );

        if (record) {
          openEditModal(record);
        }
      });
    });

    tbody.querySelectorAll("[data-payment-id]").forEach(button => {
      button.addEventListener("click", () => {
        addPaymentDetail(button.dataset.paymentId);
      });
    });
  }

  document.getElementById("results-count").textContent =
    `${filtered.length} ${
      filtered.length === 1 ? "registro" : "registros"
    }`;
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
      { label: "Monto total", field: "monto_total" },
      { label: "Total abonado", field: "total_abonado" },
      { label: "Saldo pendiente", field: "saldo_pendiente" },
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
    value == null ? undefined : value[key],
    object
  );
}

function getTotalAbonado(pago) {
  const detalles = Array.isArray(pago.detalle_pago)
    ? pago.detalle_pago
    : [];

  const totalCentavos = detalles.reduce((sum, detalle) => {
    return sum + Math.round(Number(detalle.monto || 0) * 100);
  }, 0);

  return totalCentavos / 100;
}

function getSaldoPendiente(pago) {
  const totalCentavos = Math.round(
    Number(pago.monto_total || 0) * 100
  );

  const abonadoCentavos = Math.round(
    getTotalAbonado(pago) * 100
  );

  return Math.max(0, totalCentavos - abonadoCentavos) / 100;
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatColumnValue(record, column) {
  if (column.field === "total_abonado") {
    return `$${formatMoney(getTotalAbonado(record))}`;
  }

  if (column.field === "saldo_pendiente") {
    return `$${formatMoney(getSaldoPendiente(record))}`;
  }

  return formatValue(getNestedValue(record, column.field));
}

function formatValue(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  if (typeof value === "boolean") {
    return value ? "Sí" : "No";
  }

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

      document.getElementById(item.id).textContent =
        records.length;

    } catch {
      document.getElementById(item.id).textContent = "—";
    }
  }
}

/* =====================================================
   MODAL: CREAR
===================================================== */

async function openCreateModal() {
  try {
    editingRecord = null;
    paymentActionMode = "create";
    selectedPaymentForDetail = null;

    document.getElementById("modal-title").textContent =
      `Nuevo ${singular(currentSection)}`;

    document.getElementById("btn-save").textContent =
      "Guardar registro";

    document.getElementById("form-error").textContent = "";

    if (currentSection === "alquileres") {
      await loadRentalOptions();
    }

    if (currentSection === "pagos") {
      await loadPaymentOptions();
    }

    buildForm({});

    document.getElementById("modal-record").classList.add("open");

  } catch (error) {
    console.error("Error al abrir el formulario:", error);
    showToast(error.message || "No se pudo abrir el formulario.");
  }
}

/* =====================================================
   MODAL: EDITAR
===================================================== */

async function openEditModal(record) {
  try {
    editingRecord = record;
    paymentActionMode = "create";
    selectedPaymentForDetail = null;

    document.getElementById("modal-title").textContent =
      `Editar ${singular(currentSection)}`;

    document.getElementById("btn-save").textContent =
      "Guardar cambios";

    document.getElementById("form-error").textContent = "";

    if (currentSection === "alquileres") {
      await loadRentalOptions(record);
    }

    buildForm(record);

    document.getElementById("modal-record").classList.add("open");

  } catch (error) {
    console.error("Error al abrir el formulario de edición:", error);
    showToast(error.message || "No se pudo abrir el formulario.");
  }
}

/* =====================================================
   AGREGAR OTRO ABONO A UN PAGO EXISTENTE
===================================================== */

async function addPaymentDetail(id) {
  try {
    const pago = currentRecords.find(record =>
      String(record.id_pago) === String(id)
    );

    if (!pago) {
      throw new Error("No se encontró el pago seleccionado.");
    }

    const estado = String(pago.estado_pago || "").toUpperCase();

    if (["PAGADO", "ANULADO"].includes(estado)) {
      throw new Error("Este pago no admite nuevos abonos.");
    }

    const saldo = getSaldoPendiente(pago);

    if (saldo <= 0) {
      throw new Error("Este pago ya no tiene saldo pendiente.");
    }

    await loadPaymentOptions();

    paymentActionMode = "detail";
    selectedPaymentForDetail = pago;
    editingRecord = null;

    document.getElementById("modal-title").textContent =
      `Nuevo abono - Pago #${pago.id_pago}`;

    document.getElementById("btn-save").textContent =
      "Registrar abono";

    document.getElementById("form-error").textContent = "";

    buildForm({});

    const container = document.getElementById("record-fields");

    container.insertAdjacentHTML(
      "afterbegin",
      `
        <div class="form-group full">
          <div class="payment-summary">
            <p><strong>Pago:</strong> #${escapeHTML(pago.id_pago)}</p>
            <p><strong>Monto total:</strong> $${formatMoney(pago.monto_total)}</p>
            <p><strong>Total abonado:</strong> $${formatMoney(getTotalAbonado(pago))}</p>
            <p><strong>Saldo pendiente:</strong> $${formatMoney(saldo)}</p>
          </div>
        </div>
      `
    );

    document.getElementById("modal-record").classList.add("open");

  } catch (error) {
    paymentActionMode = "create";
    selectedPaymentForDetail = null;
    showToast(error.message || "No se pudo abrir el formulario de abono.");
  }
}

/* =====================================================
   CONSTRUIR FORMULARIO
===================================================== */

function buildForm(record = {}) {
  const config = sections[currentSection];
  const container = document.getElementById("record-fields");

  let tipoPersona = "FISICA";

  if (currentSection === "clientes") {
    tipoPersona =
      getFieldValue(record, "tipo_persona") || "FISICA";
  }

  let fields = config.fields;

  // Formulario especial para registrar un abono adicional.
  if (
    currentSection === "pagos" &&
    paymentActionMode === "detail"
  ) {
    fields = paymentDetailFields;
  }

  // Al editar un pago, solamente mostrar los campos editables.
  else if (currentSection === "pagos" && editingRecord) {
    fields = config.fields.filter(field =>
      ["fecha_vencimiento", "observaciones"].includes(field.name)
    );
  }

  // Mostrar campos según el tipo de persona.
  if (currentSection === "clientes") {
    if (tipoPersona === "FISICA") {
      fields = config.fields.filter(field =>
        field.name !== "razon_social"
      );
    } else {
      fields = config.fields.filter(field =>
        !["nombres", "apellidos", "fecha_nacimiento"].includes(
          field.name
        )
      );
    }
  }

  container.innerHTML = fields.map(field => {
    let value = getFieldValue(record, field.name);

    if (field.type === "date" && value) {
      value = String(value).slice(0, 10);
    }

    if (
      currentSection === "clientes" &&
      field.name === "tipo_persona" &&
      !value
    ) {
      value = "FISICA";
    }

    const required = Boolean(field.required);
    const full = field.full ? "full" : "";

    let control = "";

    if (field.type === "select") {
      const options = Array.isArray(field.options)
        ? field.options
        : [];

      control = `
        <select
          name="${field.name}"
          ${required ? "required" : ""}
        >
          <option value="">Seleccionar...</option>

          ${options.map(option => {
            const optionValue =
              typeof option === "object"
                ? option.value
                : option;

            const optionLabel =
              typeof option === "object"
                ? option.label
                : option;

            const selected =
              String(value ?? "") === String(optionValue ?? "");

            return `
              <option
                value="${escapeHTML(String(optionValue ?? ""))}"
                ${selected ? "selected" : ""}
              >
                ${escapeHTML(String(optionLabel ?? ""))}
              </option>
            `;
          }).join("")}
        </select>
      `;

    } else if (field.type === "textarea") {
      control = `
        <textarea
          name="${field.name}"
          ${required ? "required" : ""}
        >${escapeHTML(value ?? "")}</textarea>
      `;

    } else {
      control = `
        <input
          type="${field.type || "text"}"
          name="${field.name}"
          value="${escapeHTML(value ?? "")}"
          ${required ? "required" : ""}
          ${field.type === "number" ? 'step="any" min="0"' : ""}
        />
      `;
    }

    return `
      <div class="form-group ${full}">
        <label>
          ${escapeHTML(field.label)}
          ${required ? "*" : ""}
        </label>

        ${control}
      </div>
    `;
  }).join("");

  // Aplicar las validaciones numéricas y de edad.
  configureNumericFields(container);

  // Reconstruir campos al cambiar FISICA/JURIDICA.
  if (currentSection === "clientes") {
    const tipoPersonaSelect =
      container.querySelector('[name="tipo_persona"]');

    if (tipoPersonaSelect) {
      tipoPersonaSelect.addEventListener("change", event => {
        const currentValues = Object.fromEntries(
          new FormData(
            document.getElementById("record-form")
          ).entries()
        );

        currentValues.tipo_persona = event.target.value;

        buildForm({
          ...record,
          ...currentValues
        });
      });
    }
  }
}

/* =====================================================
   OBTENER VALORES DEL FORMULARIO
===================================================== */

function getFieldValue(record, name) {
  if (!record) return "";

  const personaFields = [
    "tipo_persona",
    "tipo_documento",
    "nro_documento",
    "nombres",
    "apellidos",
    "razon_social",
    "email",
    "telefono",
    "fecha_nacimiento"
  ];

  if (
    currentSection === "clientes" &&
    personaFields.includes(name)
  ) {
    return record.persona?.[name] ?? record[name] ?? "";
  }

  return record[name] ?? "";
}

/* =====================================================
   CERRAR MODAL
===================================================== */

function closeModal() {
  document.getElementById("modal-record").classList.remove("open");

  document.getElementById("record-form").reset();

  editingRecord = null;
  paymentActionMode = "create";
  selectedPaymentForDetail = null;
}

/* =====================================================
   GUARDAR REGISTROS
===================================================== */

async function saveRecord(event) {
  event.preventDefault();

  const formElement = event.target;
  const errorBox = document.getElementById("form-error");

  errorBox.textContent = "";

  // Validar campos numéricos y edad antes de crear el payload.
  try {
    validateNumericFields(formElement);
  } catch (error) {
    errorBox.textContent = error.message;
    return;
  }

  const config = sections[currentSection];
  const isEditing = Boolean(editingRecord);

  const form = new FormData(formElement);
  const payload = {};

  for (const field of config.fields) {
    let value = form.get(field.name);

    if (value === null || value === "") {
      continue;
    }

    if (field.type === "number") {
      value = Number(String(value).replace(",", "."));
    }

    if (
      [
        "id_inmueble",
        "id_cliente",
        "id_alquiler",
        "id_metodo_pago"
      ].includes(field.name)
    ) {
      value = Number(value);
    }

    payload[field.name] = value;
  }

  if (currentSection === "clientes" && !isEditing) {
    payload.fecha_alta = new Date().toISOString();
  }

  const saveButton = document.getElementById("btn-save");

  saveButton.disabled = true;
  saveButton.textContent = "Guardando...";

  try {

    /* ================================================
       REGISTRAR UN ABONO ADICIONAL
    ================================================ */

    if (
      currentSection === "pagos" &&
      paymentActionMode === "detail"
    ) {
      if (!selectedPaymentForDetail) {
        throw new Error("No se encontró el pago seleccionado.");
      }

      const {
        id_metodo_pago,
        monto_abono,
        descripcion_abono,
        referencia_operacion
      } = payload;

      if (!id_metodo_pago) {
        throw new Error("Tenés que seleccionar un método de pago.");
      }

      if (
        !Number.isFinite(monto_abono) ||
        monto_abono <= 0
      ) {
        throw new Error("El monto del abono debe ser mayor que cero.");
      }

      const saldoPendiente =
        getSaldoPendiente(selectedPaymentForDetail);

      if (monto_abono > saldoPendiente) {
        throw new Error(
          `El abono no puede superar el saldo pendiente de $${formatMoney(saldoPendiente)}.`
        );
      }

      await apiRequest(
        `/pagos/${selectedPaymentForDetail.id_pago}/detalles`,
        {
          method: "POST",
          body: JSON.stringify({
            id_metodo_pago,
            monto: monto_abono,
            descripcion: descripcion_abono || null,
            referencia_operacion: referencia_operacion || null
          })
        }
      );

      const idPago = selectedPaymentForDetail.id_pago;

      closeModal();

      showToast(
        `Abono registrado correctamente en el pago #${idPago}.`
      );

      await loadCurrentSection();
      return;
    }

    /* ================================================
       CREAR PAGO Y REGISTRAR PRIMER ABONO
    ================================================ */

    if (currentSection === "pagos" && !isEditing) {
      const {
        id_metodo_pago,
        monto_abono,
        descripcion_abono,
        referencia_operacion,
        ...pagoPayload
      } = payload;

      if (!pagoPayload.id_alquiler) {
        throw new Error("Tenés que seleccionar un alquiler.");
      }

      if (!id_metodo_pago) {
        throw new Error("Tenés que seleccionar un método de pago.");
      }

      if (
        !Number.isFinite(pagoPayload.monto_total) ||
        pagoPayload.monto_total <= 0
      ) {
        throw new Error("El monto total debe ser mayor que cero.");
      }

      if (
        !Number.isFinite(monto_abono) ||
        monto_abono <= 0
      ) {
        throw new Error("El monto del primer abono debe ser mayor que cero.");
      }

      if (monto_abono > pagoPayload.monto_total) {
        throw new Error(
          "El monto del primer abono no puede superar el monto total."
        );
      }

      // Primera petición: crear el pago.
      const pagoResponse = await apiRequest("/pagos", {
        method: "POST",
        body: JSON.stringify(pagoPayload)
      });

      const idPago = extractPaymentId(pagoResponse);

      if (!idPago) {
        closeModal();

        showToast(
          "El pago fue enviado, pero no se pudo identificar su ID. Revisá el listado antes de volver a crearlo."
        );

        await loadCurrentSection();
        return;
      }

      // Segunda petición: registrar el primer abono.
      try {
        await apiRequest(`/pagos/${idPago}/detalles`, {
          method: "POST",
          body: JSON.stringify({
            id_metodo_pago,
            monto: monto_abono,
            descripcion: descripcion_abono || null,
            referencia_operacion: referencia_operacion || null
          })
        });

      } catch (errorAbono) {
        closeModal();

        showToast(
          `El pago #${idPago} fue creado, pero falló el registro del abono: ${errorAbono.message}`
        );

        await loadCurrentSection();
        return;
      }

      closeModal();

      showToast(
        `Pago #${idPago} y primer abono registrados correctamente.`
      );

      await loadCurrentSection();
      return;
    }

    /* ================================================
       CREAR Y MODIFICAR OTROS REGISTROS
    ================================================ */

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

    if (paymentActionMode === "detail") {
      saveButton.textContent = "Registrar abono";
    } else {
      saveButton.textContent = isEditing
        ? "Guardar cambios"
        : "Guardar registro";
    }
  }
}

/* =====================================================
   OBTENER ID DEL PAGO CREADO
===================================================== */

function extractPaymentId(data) {
  if (!data || typeof data !== "object") {
    return null;
  }

  if (Array.isArray(data)) {
    for (const item of data) {
      const id = extractPaymentId(item);

      if (id != null) return id;
    }

    return null;
  }

  if (data.id_pago != null) {
    return data.id_pago;
  }

  const possibleKeys = [
    "datos",
    "data",
    "pago",
    "registro"
  ];

  for (const key of possibleKeys) {
    const result = extractPaymentId(data[key]);

    if (result != null) {
      return result;
    }
  }

  return null;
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
  const toastMessage = document.getElementById("toast-msg");

  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =====================================================
   CERRAR MODAL AL HACER CLIC AFUERA
===================================================== */

document.getElementById("modal-record").addEventListener("click", event => {
  if (event.target.id === "modal-record") {
    closeModal();
  }
});

