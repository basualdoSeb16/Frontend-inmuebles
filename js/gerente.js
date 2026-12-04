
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
let availablePersons = [];

let paymentActionMode = "create";
let selectedPaymentForDetail = null;

/* =====================================================
   CONFIGURACIÓN DE VALIDACIONES
===================================================== */

// Campos que deben aceptar exclusivamente dígitos.
const DIGITS_ONLY_FIELDS = [
  "nro_documento",
  "telefono",
  "numero",
  "piso",
  "departamento",
  "codigo_postal"
];

// Campos numéricos que no admiten decimales.
const INTEGER_FIELDS = [
  "cantidad_ambientes",
  "cantidad_dormitorios",
  "cantidad_banios"
];

/* =====================================================
   CONFIGURACIÓN DE SECCIONES
===================================================== */

const sections = {
  inmuebles: {
    title: "Inmuebles",
    description: "Listado de inmuebles registrados.",
    endpoint: "/inmuebles",
    idField: "id_inmueble",
    fields: [
      { name: "id_domicilio", label: "Domicilio", type: "select", options: [], required: true, full: true },
      { name: "id_propietario", label: "Propietario", type: "select", options: [], required: true, full: true },
      {
        name: "tipo_inmueble",
        label: "Tipo de inmueble",
        type: "select",
        required: true,
        options: [
          { value: "CASA", label: "Casa" },
          { value: "DEPARTAMENTO", label: "Departamento" },
          { value: "LOCAL", label: "Local" },
          { value: "OFICINA", label: "Oficina" },
          { value: "TERRENO", label: "Terreno" },
          { value: "OTRO", label: "Otro" }
        ]
      },
      { name: "descripcion", label: "Descripción", type: "textarea", full: true },
      { name: "superficie", label: "Superficie (m²)", type: "number", required: true },
      { name: "cantidad_ambientes", label: "Cantidad de ambientes", type: "number" },
      { name: "cantidad_dormitorios", label: "Cantidad de dormitorios", type: "number" },
      { name: "cantidad_banios", label: "Cantidad de baños", type: "number" },
      { name: "precio", label: "Precio de alquiler", type: "number", required: true },
      { name: "moneda", label: "Moneda", type: "select", options: ["ARS", "USD"], required: true },
      { name: "fecha_ingreso", label: "Fecha de ingreso", type: "date", required: true }
    ]
  },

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
      { name: "id_inmueble", label: "Inmueble disponible", type: "select", options: [], required: true },
      { name: "id_cliente", label: "Cliente", type: "select", options: [], required: true },
      { name: "fecha_inicio", label: "Fecha de inicio", type: "date", required: true },
      { name: "fecha_fin", label: "Fecha de finalización", type: "date" },
      { name: "monto_acordado", label: "Monto acordado", type: "number", required: true },
      { name: "moneda", label: "Moneda", type: "select", options: ["ARS", "USD"], required: true },
      { name: "frecuencia_pago", label: "Frecuencia de pago", type: "select", options: ["MENSUAL", "QUINCENAL", "SEMANAL", "DIARIA"], required: true },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true }
    ]
  },

  pagos: {
    title: "Pagos",
    description: "Listado de pagos registrados.",
    endpoint: "/pagos",
    idField: "id_pago",
    fields: [
      { name: "id_alquiler", label: "Alquiler", type: "select", options: [], required: true },
      { name: "monto_total", label: "Monto total del pago", type: "number", required: true },
      { name: "fecha_vencimiento", label: "Fecha de vencimiento", type: "date", required: true },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true },
      { name: "id_metodo_pago", label: "Método de pago", type: "select", options: [], required: true },
      { name: "monto_abono", label: "Monto del primer abono", type: "number", required: true },
      { name: "descripcion_abono", label: "Descripción del abono", type: "textarea", full: true },
      { name: "referencia_operacion", label: "Referencia de operación", type: "text" }
    ]
  },

  propietarios: {
    title: "Propietarios",
    description: "Listado de propietarios registrados.",
    endpoint: "/propietarios",
    idField: "id_propietario",
    fields: [
      { name: "tipo_persona", label: "Tipo de persona", type: "select", options: ["FISICA", "JURIDICA"], required: true },
      { name: "tipo_documento", label: "Tipo de documento", type: "select", options: ["DNI", "CUIT", "CUIL", "PASAPORTE", "OTRO"], required: true },
      { name: "nro_documento", label: "Número de documento", required: true },
      { name: "nombres", label: "Nombres" },
      { name: "apellidos", label: "Apellidos" },
      { name: "razon_social", label: "Razón social" },
      { name: "email", label: "Correo electrónico", type: "email" },
      { name: "telefono", label: "Teléfono" },
      { name: "fecha_nacimiento", label: "Fecha de nacimiento", type: "date" },
      { name: "fecha_alta", label: "Fecha de alta", type: "date", required: true },
      { name: "observaciones", label: "Observaciones", type: "textarea", full: true }
    ]
  },

  domicilios: {
    title: "Domicilios",
    description: "Listado de domicilios registrados.",
    endpoint: "/domicilios",
    idField: "id_domicilio",
    fields: [
      { name: "id_persona", label: "Persona asociada", type: "select", options: [], required: true, full: true },
      { name: "tipo_domicilio", label: "Tipo de domicilio", type: "select", options: ["PARTICULAR", "LEGAL", "COMERCIAL", "OTRO"] },
      { name: "calle", label: "Calle", required: true },
      { name: "numero", label: "Número" },
      { name: "piso", label: "Piso" },
      { name: "departamento", label: "Departamento" },
      { name: "localidad", label: "Localidad", required: true },
      {
        name: "provincia",
        label: "Provincia",
        type: "select",
        options: [
          "Buenos Aires", "Catamarca", "Chaco", "Chubut",
          "Ciudad Autónoma de Buenos Aires", "Córdoba",
          "Corrientes", "Entre Ríos", "Formosa", "Jujuy",
          "La Pampa", "La Rioja", "Mendoza", "Misiones",
          "Neuquén", "Río Negro", "Salta", "San Juan",
          "San Luis", "Santa Cruz", "Santa Fe",
          "Santiago del Estero", "Tierra del Fuego", "Tucumán"
        ],
        required: true
      },
      { name: "codigo_postal", label: "Código postal" },
      { name: "referencia", label: "Referencia", type: "textarea", full: true }
    ]
  }
};

/* =====================================================
   VALIDACIONES DE CAMPOS NUMÉRICOS Y EDAD
===================================================== */

// Calcula la fecha máxima permitida para tener 18 años.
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

// Comprueba que una persona tenga al menos 18 años.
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

// Configura campos que solo admiten dígitos.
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

// Configura campos que admiten números decimales o enteros.
function configureDecimalInput(input, integerOnly = false) {
  if (!input) return;

  input.type = "text";
  input.inputMode = integerOnly ? "numeric" : "decimal";
  input.dataset.numericKind = integerOnly ? "integer" : "decimal";

  input.addEventListener("input", () => {
    let value = input.value.replace(/,/g, ".");

    // Elimina cualquier carácter que no sea número o punto.
    value = value.replace(/[^\d.]/g, "");

    // Permite solamente un punto decimal.
    const parts = value.split(".");

    if (parts.length > 2) {
      value = parts[0] + "." + parts.slice(1).join("");
    }

    // Los campos enteros no admiten puntos.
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

// Configura todos los campos numéricos del formulario.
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

// Valida los valores antes de enviar el formulario.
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
          `El campo ${input.name.replace(/_/g, " ")} solo admite números.`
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
          `El campo ${input.name.replace(/_/g, " ")} contiene un valor numérico inválido.`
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
  const isManager = roles.some(role => normalizeRole(role) === "GERENTE");

  if (!isManager) {
    showToast("Esta pantalla es exclusiva para gerentes.");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);

    return;
  }

  const fullName = [user.nombres, user.apellidos].filter(Boolean).join(" ");

  document.getElementById("user-name").textContent =
    fullName || user.nombre_usuario || "Gerente";

  document.getElementById("user-role").textContent = "Gerente";

  document.getElementById("user-avatar").textContent =
    (user.nombres || user.nombre_usuario || "G").charAt(0).toUpperCase();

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
    if (response.status === 401) logout();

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
   EXTRAER REGISTROS
===================================================== */

function extractRecords(data) {
  if (Array.isArray(data)) return data;

  const possibleKeys = [
    "datos", "data", "registros", "inmuebles",
    "clientes", "alquileres", "pagos",
    "propietarios", "domicilios"
  ];

  for (const key of possibleKeys) {
    if (Array.isArray(data?.[key])) return data[key];
  }

  return [];
}

/* =====================================================
   UTILIDADES PARA PAGOS Y ABONOS
===================================================== */

function getTotalAbonado(pago) {
  const detalles = Array.isArray(pago?.detalle_pago)
    ? pago.detalle_pago
    : [];

  const totalCentavos = detalles.reduce((total, detalle) => {
    return total + Math.round(Number(detalle.monto || 0) * 100);
  }, 0);

  return totalCentavos / 100;
}

function getSaldoPendiente(pago) {
  const totalCentavos = Math.round(Number(pago?.monto_total || 0) * 100);
  const abonadoCentavos = Math.round(getTotalAbonado(pago) * 100);

  return Math.max(0, totalCentavos - abonadoCentavos) / 100;
}

function formatMoney(value) {
  return Number(value || 0).toFixed(2);
}

/* =====================================================
   UTILIDADES PARA ESTADOS E IDENTIFICADORES
===================================================== */

function isActiveRecord(record, stateField) {
  if (!record) return false;

  const state = record[stateField];
  const activeState =
    state == null || String(state).toUpperCase() === "ACTIVO";

  return activeState && !record.fecha_baja;
}

// Identifica registros dados de baja lógica.
function isInactiveRecord(record, stateField) {
  const state = String(record?.[stateField] || "").toUpperCase();

  return Boolean(record?.fecha_baja) || state === "INACTIVO";
}

// Indica qué módulos permiten reactivar registros.
function canReactivateSection() {
  return [
    "inmuebles",
    "clientes",
    "propietarios",
    "domicilios"
  ].includes(currentSection);
}

// Obtiene el campo de estado correspondiente al módulo.
function getStateField(section) {
  const stateFields = {
    inmuebles: "estado_inmueble",
    clientes: "estado_cliente",
    propietarios: "estado_propietario",
    domicilios: "estado_domicilio"
  };

  return stateFields[section] || null;
}

function getInmuebleDomicilioId(record) {
  return record?.id_domicilio ?? record?.domicilio?.id_domicilio ?? "";
}

function getInmueblePropietarioId(record) {
  return record?.id_propietario ?? record?.propietario?.id_propietario ?? "";
}

/* =====================================================
   OPCIONES PARA INMUEBLES
===================================================== */

async function loadInmuebleOptions(record = null) {
  const [domiciliosResponse, propietariosResponse, inmueblesResponse] =
    await Promise.all([
      apiRequest("/domicilios"),
      apiRequest("/propietarios"),
      apiRequest("/inmuebles")
    ]);

  const domicilios = extractRecords(domiciliosResponse);
  const propietarios = extractRecords(propietariosResponse);
  const inmuebles = extractRecords(inmueblesResponse);

  const domiciliosOcupados = new Set(
    inmuebles
      .map(inmueble => Number(getInmuebleDomicilioId(inmueble)))
      .filter(id => Number.isFinite(id) && id > 0)
  );

  const domicilioActual = Number(getInmuebleDomicilioId(record));
  const propietarioActual = Number(getInmueblePropietarioId(record));

  const domiciliosDisponibles = domicilios.filter(domicilio => {
    const id = Number(domicilio.id_domicilio);
    const estaActivo = isActiveRecord(domicilio, "estado_domicilio");
    const estaLibre = !domiciliosOcupados.has(id);
    const esDomicilioActual =
      Number.isFinite(domicilioActual) && id === domicilioActual;

    return estaActivo && (estaLibre || esDomicilioActual);
  });

  const opcionesDomicilios = domiciliosDisponibles.map(domicilio => {
    const direccion = [domicilio.calle, domicilio.numero].filter(Boolean).join(" ");
    const ubicacion = [domicilio.localidad, domicilio.provincia].filter(Boolean).join(", ");

    return {
      value: domicilio.id_domicilio,
      label: `${direccion || "Domicilio sin calle"}${ubicacion ? ` - ${ubicacion}` : ""}`
    };
  });

  const propietariosActivos = propietarios.filter(propietario =>
    isActiveRecord(propietario, "estado_propietario")
  );

  const opcionesPropietarios = propietariosActivos.map(propietario => {
    const persona = propietario.persona || {};

    const nombre = persona.tipo_persona === "JURIDICA"
      ? persona.razon_social
      : `${persona.apellidos || ""}, ${persona.nombres || ""}`.replace(/^,\s*|,\s*$/g, "");

    return {
      value: propietario.id_propietario,
      label: nombre || `Propietario #${propietario.id_propietario}`
    };
  });

  if (
    propietarioActual &&
    !opcionesPropietarios.some(opcion =>
      Number(opcion.value) === propietarioActual
    )
  ) {
    const persona = record?.propietario?.persona || {};

    const nombre = persona.tipo_persona === "JURIDICA"
      ? persona.razon_social
      : `${persona.apellidos || ""}, ${persona.nombres || ""}`.replace(/^,\s*|,\s*$/g, "");

    opcionesPropietarios.push({
      value: propietarioActual,
      label: `${nombre || `Propietario #${propietarioActual}`} (actual)`
    });
  }

  sections.inmuebles.fields.find(campo => campo.name === "id_domicilio").options =
    opcionesDomicilios;

  sections.inmuebles.fields.find(campo => campo.name === "id_propietario").options =
    opcionesPropietarios;
}

/* =====================================================
   OPCIONES PARA ALQUILERES
===================================================== */

async function loadRentalOptions(record = null) {
  const [inmueblesResponse, clientesResponse, alquileresResponse] =
    await Promise.all([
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
      const direccion = [domicilio.calle, domicilio.numero].filter(Boolean).join(" ");
      const ubicacion = [domicilio.localidad, domicilio.provincia].filter(Boolean).join(", ");
      const descripcion = [inmueble.tipo_inmueble, direccion, ubicacion].filter(Boolean).join(" - ");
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

  sections.alquileres.fields.find(field => field.name === "id_inmueble").options =
    availableProperties;

  sections.alquileres.fields.find(field => field.name === "id_cliente").options =
    activeClients;
}

/* =====================================================
   OPCIONES PARA PAGOS
===================================================== */

async function loadPaymentOptions() {
  const [alquileresResponse, metodosResponse] = await Promise.all([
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

      const nombreCliente = persona.tipo_persona === "JURIDICA"
        ? persona.razon_social
        : `${persona.nombres || ""} ${persona.apellidos || ""}`.trim();

      const cliente = nombreCliente || `Cliente #${alquiler.id_cliente}`;

      return {
        value: alquiler.id_alquiler,
        label:
          `Alquiler #${alquiler.id_alquiler} - ` +
          `Inmueble #${alquiler.id_inmueble} - ` +
          `${cliente} - ${alquiler.estado_alquiler}`
      };
    });

  activePaymentMethods = metodos
    .filter(metodo => metodo.estado_metodo === "ACTIVO")
    .map(metodo => ({
      value: metodo.id_metodo_pago,
      label: metodo.nombre_metodo
    }));

  sections.pagos.fields.find(field => field.name === "id_alquiler").options =
    availableRentals;

  sections.pagos.fields.find(field => field.name === "id_metodo_pago").options =
    activePaymentMethods;
}

/* =====================================================
   OPCIONES PARA DOMICILIOS
===================================================== */

async function loadPersonOptions(record = null) {
  const [clientesResponse, propietariosResponse] = await Promise.all([
    apiRequest("/clientes"),
    apiRequest("/propietarios")
  ]);

  const clientes = extractRecords(clientesResponse);
  const propietarios = extractRecords(propietariosResponse);
  const personas = new Map();

  [...clientes, ...propietarios].forEach(registro => {
    const persona = registro.persona;
    if (!persona || persona.id_persona == null) return;

    const nombre = persona.tipo_persona === "JURIDICA"
      ? persona.razon_social
      : `${persona.nombres || ""} ${persona.apellidos || ""}`.trim();

    const documento = persona.nro_documento ? ` - ${persona.nro_documento}` : "";

    personas.set(Number(persona.id_persona), {
      value: persona.id_persona,
      label: `${nombre || "Persona sin nombre"}${documento}`
    });
  });

  if (record?.persona?.id_persona != null) {
    const persona = record.persona;

    const nombre = persona.tipo_persona === "JURIDICA"
      ? persona.razon_social
      : `${persona.nombres || ""} ${persona.apellidos || ""}`.trim();

    personas.set(Number(persona.id_persona), {
      value: persona.id_persona,
      label: nombre || `Persona #${persona.id_persona}`
    });
  }

  availablePersons = [...personas.values()];

  sections.domicilios.fields.find(field => field.name === "id_persona").options =
    availablePersons;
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
    tab.classList.toggle("active", tab.dataset.section === section);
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
    inmuebles: "inmueble",
    clientes: "cliente",
    alquileres: "alquiler",
    pagos: "pago",
    propietarios: "propietario",
    domicilios: "domicilio"
  }[section] || "registro";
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
   TABLAS Y ACCIONES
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

      const stateField = getStateField(currentSection);

      const inactive = stateField
        ? isInactiveRecord(record, stateField)
        : false;

      const puedeReactivar =
        canReactivateSection() && inactive;

      const puedeAbonar =
        currentSection === "pagos" &&
        !["PAGADO", "ANULADO"].includes(
          String(record.estado_pago || "").toUpperCase()
        ) &&
        getSaldoPendiente(record) > 0;

      const actionLabel = ["alquileres", "pagos"].includes(currentSection)
        ? "Anular"
        : "Eliminar";

      return `
        <tr>
          ${columns.map(column => `
            <td>${escapeHTML(formatColumnValue(record, column.field))}</td>
          `).join("")}

          <td>
            ${puedeReactivar ? `
              <button
                type="button"
                class="btn-edit"
                data-reactivate-id="${escapeHTML(id)}"
              >
                Reactivar
              </button>
            ` : ""}

            ${!inactive ? `
              ${puedeAbonar ? `
                <button
                  type="button"
                  class="btn-edit"
                  data-payment-detail-id="${escapeHTML(id)}"
                >
                  + Abonar
                </button>
              ` : ""}

              <button
                type="button"
                class="btn-edit"
                data-edit-id="${escapeHTML(id)}"
              >
                Editar
              </button>

              <button
                type="button"
                class="btn-delete"
                data-delete-id="${escapeHTML(id)}"
              >
                ${actionLabel}
              </button>
            ` : ""}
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

    tbody.querySelectorAll("[data-delete-id]").forEach(button => {
      button.addEventListener("click", () => {
        eliminarRegistro(button.dataset.deleteId);
      });
    });

    tbody.querySelectorAll("[data-payment-detail-id]").forEach(button => {
      button.addEventListener("click", () => {
        addPaymentDetail(button.dataset.paymentDetailId);
      });
    });

    tbody.querySelectorAll("[data-reactivate-id]").forEach(button => {
      button.addEventListener("click", () => {
        reactivarRegistro(button.dataset.reactivateId);
      });
    });
  }

  document.getElementById("results-count").textContent =
    `${filtered.length} ${filtered.length === 1 ? "registro" : "registros"}`;
}

/* =====================================================
   COLUMNAS DE LAS TABLAS
===================================================== */

function getColumns(section) {
  const columns = {
    inmuebles: [
      { label: "ID", field: "id_inmueble" },
      { label: "Tipo", field: "tipo_inmueble" },
      { label: "Calle", field: "domicilio.calle" },
      { label: "Número", field: "domicilio.numero" },
      { label: "Localidad", field: "domicilio.localidad" },
      { label: "Propietario", field: "propietario.persona.apellidos" },
      { label: "Superficie", field: "superficie" },
      { label: "Precio", field: "precio" },
      { label: "Moneda", field: "moneda" },
      { label: "Estado", field: "estado_inmueble" }
    ],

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
      { label: "Total abonado", field: "__total_abonado" },
      { label: "Saldo pendiente", field: "__saldo_pendiente" },
      { label: "Vencimiento", field: "fecha_vencimiento" },
      { label: "Estado", field: "estado_pago" }
    ],

    propietarios: [
      { label: "ID", field: "id_propietario" },
      { label: "Nombre", field: "persona.nombres" },
      { label: "Apellido", field: "persona.apellidos" },
      { label: "Razón social", field: "persona.razon_social" },
      { label: "Documento", field: "persona.nro_documento" },
      { label: "Correo", field: "persona.email" },
      { label: "Teléfono", field: "persona.telefono" },
      { label: "Estado", field: "estado_propietario" }
    ],

    domicilios: [
      { label: "ID", field: "id_domicilio" },
      { label: "Persona", field: "persona.nombres" },
      { label: "Apellido", field: "persona.apellidos" },
      { label: "Calle", field: "calle" },
      { label: "Número", field: "numero" },
      { label: "Localidad", field: "localidad" },
      { label: "Provincia", field: "provincia" },
      { label: "Código postal", field: "codigo_postal" }
    ]
  };

  return columns[section] || [];
}

function formatColumnValue(record, field) {
  if (field === "__total_abonado") {
    return formatMoney(getTotalAbonado(record));
  }

  if (field === "__saldo_pendiente") {
    return formatMoney(getSaldoPendiente(record));
  }

  return formatValue(getNestedValue(record, field));
}

function getRecordValues(record) {
  const values = [];

  function collect(value) {
    if (value == null) return;

    if (Array.isArray(value)) {
      value.forEach(collect);
      return;
    }

    if (typeof value === "object") {
      Object.values(value).forEach(collect);
      return;
    }

    values.push(value);
  }

  collect(record);
  return values;
}

function getNestedValue(object, path) {
  return path.split(".").reduce((value, key) =>
    value == null ? undefined : value[key],
    object
  );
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
    { id: "stat-inmuebles", endpoint: "/inmuebles" },
    { id: "stat-clientes", endpoint: "/clientes" },
    { id: "stat-alquileres", endpoint: "/alquileres" },
    { id: "stat-pagos", endpoint: "/pagos" },
    { id: "stat-propietarios", endpoint: "/propietarios" }
  ];

  for (const item of endpoints) {
    const element = document.getElementById(item.id);
    if (!element) continue;

    try {
      const response = await apiRequest(item.endpoint);
      element.textContent = extractRecords(response).length;
    } catch {
      element.textContent = "—";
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

    document.getElementById("btn-save").textContent = "Guardar registro";
    document.getElementById("form-error").textContent = "";

    if (currentSection === "inmuebles") await loadInmuebleOptions();
    if (currentSection === "alquileres") await loadRentalOptions();
    if (currentSection === "pagos") await loadPaymentOptions();
    if (currentSection === "domicilios") await loadPersonOptions();

    const initialValues = {};

    if (["clientes", "propietarios"].includes(currentSection)) {
      initialValues.tipo_persona = "FISICA";
    }

    if (currentSection === "propietarios") {
      initialValues.fecha_alta = new Date().toISOString().slice(0, 10);
    }

    if (currentSection === "inmuebles") {
      initialValues.fecha_ingreso = new Date().toISOString().slice(0, 10);
      initialValues.moneda = "ARS";
    }

    buildForm(initialValues);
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

    document.getElementById("btn-save").textContent = "Guardar cambios";
    document.getElementById("form-error").textContent = "";

    if (currentSection === "inmuebles") await loadInmuebleOptions(record);
    if (currentSection === "alquileres") await loadRentalOptions(record);
    if (currentSection === "domicilios") await loadPersonOptions(record);

    buildForm(record);
    document.getElementById("modal-record").classList.add("open");

  } catch (error) {
    console.error("Error al abrir el formulario de edición:", error);
    showToast(error.message || "No se pudo abrir el formulario.");
  }
}

/* =====================================================
   AGREGAR UN NUEVO ABONO A UN PAGO EXISTENTE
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
      throw new Error("Este pago no tiene saldo pendiente.");
    }

    const metodosResponse = await apiRequest("/metodos-pago");
    const metodos = extractRecords(metodosResponse);

    activePaymentMethods = metodos
      .filter(metodo => metodo.estado_metodo === "ACTIVO")
      .map(metodo => ({
        value: metodo.id_metodo_pago,
        label: metodo.nombre_metodo
      }));

    if (!activePaymentMethods.length) {
      throw new Error("No hay métodos de pago activos disponibles.");
    }

    sections.pagos.fields.find(field =>
      field.name === "id_metodo_pago"
    ).options = activePaymentMethods;

    paymentActionMode = "detail";
    selectedPaymentForDetail = pago;
    editingRecord = null;

    document.getElementById("modal-title").textContent =
      `Agregar abono al pago #${pago.id_pago}`;

    document.getElementById("btn-save").textContent = "Registrar abono";
    document.getElementById("form-error").textContent = "";

    buildForm({});

    const info = document.createElement("div");
    info.className = "form-group full";
    info.innerHTML = `
      <div>
        <strong>Monto total:</strong> ${escapeHTML(formatMoney(pago.monto_total))}
        <br>
        <strong>Total abonado:</strong> ${escapeHTML(formatMoney(getTotalAbonado(pago)))}
        <br>
        <strong>Saldo pendiente:</strong> ${escapeHTML(formatMoney(saldo))}
      </div>
    `;

    document.getElementById("record-fields").prepend(info);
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

  if (["clientes", "propietarios"].includes(currentSection)) {
    tipoPersona = getFieldValue(record, "tipo_persona") || "FISICA";
  }

  let fields = config.fields;

  if (currentSection === "pagos" && paymentActionMode === "detail") {
    fields = [
      { name: "id_metodo_pago", label: "Método de pago", type: "select", options: activePaymentMethods, required: true },
      { name: "monto_abono", label: "Monto del nuevo abono", type: "number", required: true },
      { name: "descripcion_abono", label: "Descripción del abono", type: "textarea", full: true },
      { name: "referencia_operacion", label: "Referencia de operación", type: "text" }
    ];
  }

  if (currentSection === "pagos" && editingRecord) {
    fields = config.fields.filter(field =>
      ["fecha_vencimiento", "observaciones"].includes(field.name)
    );
  }

  if (currentSection === "propietarios" && editingRecord) {
    fields = fields.filter(field => field.name !== "fecha_alta");
  }

  if (["clientes", "propietarios"].includes(currentSection)) {
    if (tipoPersona === "FISICA") {
      fields = fields.filter(field => field.name !== "razon_social");
    } else {
      fields = fields.filter(field =>
        !["nombres", "apellidos", "fecha_nacimiento"].includes(field.name)
      );
    }
  }

  container.innerHTML = fields.map(field => {
    let value = getFieldValue(record, field.name);

    if (field.type === "date" && value) {
      value = String(value).slice(0, 10);
    }

    if (
      ["clientes", "propietarios"].includes(currentSection) &&
      field.name === "tipo_persona" &&
      !value
    ) {
      value = "FISICA";
    }

    let required = Boolean(field.required);

    if (["clientes", "propietarios"].includes(currentSection)) {
      if (
        tipoPersona === "FISICA" &&
        ["nombres", "apellidos"].includes(field.name)
      ) {
        required = true;
      }

      if (tipoPersona === "JURIDICA" && field.name === "razon_social") {
        required = true;
      }
    }

    const full = field.full ? "full" : "";
    let control = "";

    if (field.type === "select") {
      const options = Array.isArray(field.options) ? field.options : [];

      control = `
        <select name="${field.name}" ${required ? "required" : ""}>
          <option value="">Seleccionar...</option>

          ${options.map(option => {
            const optionValue =
              typeof option === "object" ? option.value : option;

            const optionLabel =
              typeof option === "object" ? option.label : option;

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
        <textarea name="${field.name}" ${required ? "required" : ""}>${escapeHTML(value ?? "")}</textarea>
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

  // Aplicar validaciones numéricas y de edad.
  configureNumericFields(container);

  if (["clientes", "propietarios"].includes(currentSection)) {
    const tipoPersonaSelect = container.querySelector('[name="tipo_persona"]');

    if (tipoPersonaSelect) {
      tipoPersonaSelect.addEventListener("change", event => {
        const currentValues = Object.fromEntries(
          new FormData(document.getElementById("record-form")).entries()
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
   OBTENER VALORES PARA LOS FORMULARIOS
===================================================== */

function getFieldValue(record, name) {
  if (!record) return "";

  const personaFields = [
    "tipo_persona", "tipo_documento", "nro_documento",
    "nombres", "apellidos", "razon_social",
    "email", "telefono", "fecha_nacimiento"
  ];

  if (
    ["clientes", "propietarios"].includes(currentSection) &&
    personaFields.includes(name)
  ) {
    return record.persona?.[name] ?? record[name] ?? "";
  }

  if (currentSection === "domicilios" && name === "id_persona") {
    return record.id_persona ?? record.persona?.id_persona ?? "";
  }

  if (currentSection === "inmuebles") {
    if (name === "id_domicilio") return getInmuebleDomicilioId(record);
    if (name === "id_propietario") return getInmueblePropietarioId(record);
  }

  return record[name] ?? "";
}

/* =====================================================
   CERRAR MODAL
===================================================== */

function closeModal() {
  const modal = document.getElementById("modal-record");
  const form = document.getElementById("record-form");

  if (modal) modal.classList.remove("open");
  if (form) form.reset();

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

  // Validar números, dígitos y fecha de nacimiento.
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

    if (value === null || value === "") continue;

    if (field.type === "number") {
      value = Number(String(value).replace(",", "."));
    }

    if (
      [
        "id_inmueble", "id_cliente", "id_alquiler",
        "id_metodo_pago", "id_persona",
        "id_domicilio", "id_propietario"
      ].includes(field.name)
    ) {
      value = Number(value);
    }

    payload[field.name] = value;
  }

  if (currentSection === "pagos" && paymentActionMode === "detail") {
    payload.id_metodo_pago = Number(form.get("id_metodo_pago"));
    payload.monto_abono = Number(String(form.get("monto_abono")).replace(",", "."));
    payload.descripcion_abono = form.get("descripcion_abono") || null;
    payload.referencia_operacion = form.get("referencia_operacion") || null;
  }

  if (currentSection === "clientes" && !isEditing) {
    payload.fecha_alta = new Date().toISOString();
  }

  if (currentSection === "propietarios" && !isEditing) {
    payload.fecha_alta = new Date().toISOString();
  }

  if (currentSection === "inmuebles") {
    if (!payload.id_domicilio) {
      errorBox.textContent = "Tenés que seleccionar un domicilio.";
      return;
    }

    if (!payload.id_propietario) {
      errorBox.textContent = "Tenés que seleccionar un propietario.";
      return;
    }

    if (!payload.tipo_inmueble) {
      errorBox.textContent = "Tenés que seleccionar el tipo de inmueble.";
      return;
    }
  }

  const saveButton = document.getElementById("btn-save");

  errorBox.textContent = "";
  saveButton.disabled = true;
  saveButton.textContent = "Guardando...";

  try {
    if (currentSection === "pagos" && paymentActionMode === "detail") {
      if (!selectedPaymentForDetail) {
        throw new Error("No se encontró el pago al que se quiere agregar el abono.");
      }

      const idPago = selectedPaymentForDetail.id_pago;
      const saldoPendiente = getSaldoPendiente(selectedPaymentForDetail);

      if (!payload.id_metodo_pago) {
        throw new Error("Tenés que seleccionar un método de pago.");
      }

      if (!Number.isFinite(payload.monto_abono) || payload.monto_abono <= 0) {
        throw new Error("El monto del abono debe ser mayor que cero.");
      }

      if (payload.monto_abono > saldoPendiente) {
        throw new Error(
          `El abono no puede superar el saldo pendiente de ${formatMoney(saldoPendiente)}.`
        );
      }

      await apiRequest(`/pagos/${idPago}/detalles`, {
        method: "POST",
        body: JSON.stringify({
          id_metodo_pago: payload.id_metodo_pago,
          monto: payload.monto_abono,
          descripcion: payload.descripcion_abono,
          referencia: payload.referencia_operacion
        })
      });

      closeModal();
      showToast(`Abono registrado correctamente en el pago #${idPago}.`);

      await loadCurrentSection();
      return;
    }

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

      if (!Number.isFinite(monto_abono) || monto_abono <= 0) {
        throw new Error("El monto del primer abono debe ser mayor que cero.");
      }

      if (monto_abono > pagoPayload.monto_total) {
        throw new Error("El monto del primer abono no puede superar el monto total.");
      }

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

      try {
        await apiRequest(`/pagos/${idPago}/detalles`, {
          method: "POST",
          body: JSON.stringify({
            id_metodo_pago,
            monto: monto_abono,
            descripcion: descripcion_abono,
            referencia: referencia_operacion || null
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
      showToast(`Pago #${idPago} y primer abono registrados correctamente.`);

      await loadCurrentSection();
      return;
    }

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

    saveButton.textContent =
      paymentActionMode === "detail"
        ? "Registrar abono"
        : isEditing
          ? "Guardar cambios"
          : "Guardar registro";
  }
}

/* =====================================================
   ELIMINAR O ANULAR REGISTROS
===================================================== */

async function eliminarRegistro(id) {
  const acciones = {
    inmuebles: {
      mensaje: "¿Estás seguro de que querés dar de baja este inmueble? Pasará a estado INACTIVO.",
      exito: "Inmueble dado de baja correctamente."
    },
    clientes: {
      mensaje: "¿Estás seguro de que querés dar de baja este cliente?",
      exito: "Cliente dado de baja correctamente."
    },
    alquileres: {
      mensaje: "¿Estás seguro de que querés anular este alquiler?",
      exito: "Alquiler anulado correctamente."
    },
    pagos: {
      mensaje: "¿Estás seguro de que querés anular este pago?",
      exito: "Pago anulado correctamente."
    },
    propietarios: {
      mensaje: "¿Estás seguro de que querés dar de baja este propietario?",
      exito: "Propietario dado de baja correctamente."
    },
    domicilios: {
      mensaje: "¿Estás seguro de que querés dar de baja este domicilio?",
      exito: "Domicilio dado de baja correctamente."
    }
  };

  const accion = acciones[currentSection];
  if (!accion) return;

  if (!window.confirm(accion.mensaje)) return;

  const config = sections[currentSection];

  try {
    await apiRequest(`${config.endpoint}/${id}`, {
      method: "DELETE"
    });

    showToast(accion.exito || "Registro eliminado correctamente.");
    await loadCurrentSection();

  } catch (error) {
    showToast(error.message);
  }
}

/* =====================================================
   REACTIVAR REGISTROS
===================================================== */

async function reactivarRegistro(id) {
  if (!canReactivateSection()) {
    showToast("Este módulo no permite reactivar registros.");
    return;
  }

  const endpoints = {
    inmuebles: {
      url: `/inmuebles/${id}/reactivar`,
      method: "POST"
    },
    domicilios: {
      url: `/domicilios/${id}/reactivar`,
      method: "POST"
    },
    clientes: {
      url: `/clientes/${id}`,
      method: "PATCH",
      body: { estado_cliente: "ACTIVO" }
    },
    propietarios: {
      url: `/propietarios/${id}`,
      method: "PATCH",
      body: { estado_propietario: "ACTIVO" }
    }
  };

  const config = endpoints[currentSection];

  if (!config) {
    showToast("No existe una operación de reactivación para este módulo.");
    return;
  }

  const confirmado = window.confirm(
    `¿Querés reactivar este registro de ${sections[currentSection].title}?`
  );

  if (!confirmado) return;

  try {
    await apiRequest(config.url, {
      method: config.method,
      ...(config.body
        ? { body: JSON.stringify(config.body) }
        : {})
    });

    showToast("Registro reactivado correctamente.");

    await loadCurrentSection();
    await updateStats();

  } catch (error) {
    console.error("Error al reactivar el registro:", error);
    showToast(error.message || "No se pudo reactivar el registro.");
  }
}

/* =====================================================
   OBTENER ID DEL PAGO CREADO
===================================================== */

function extractPaymentId(data) {
  if (!data || typeof data !== "object") return null;

  if (Array.isArray(data)) {
    for (const item of data) {
      const id = extractPaymentId(item);
      if (id != null) return id;
    }

    return null;
  }

  if (data.id_pago != null) return data.id_pago;

  const possibleKeys = ["datos", "data", "pago", "registro"];

  for (const key of possibleKeys) {
    const result = extractPaymentId(data[key]);
    if (result != null) return result;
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
   BUSCADOR
===================================================== */

const searchInput = document.getElementById("search-input");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderRecords();
  });
}

/* =====================================================
   CERRAR MODAL AL HACER CLIC AFUERA
===================================================== */

const modalRecord = document.getElementById("modal-record");

if (modalRecord) {
  modalRecord.addEventListener("click", event => {
    if (event.target.id === "modal-record") {
      closeModal();
    }
  });
}


