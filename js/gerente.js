
const API = "http://localhost:3000/api";

/* =====================================================
   CONFIGURACIÓN DE SECCIONES
===================================================== */

const sections = {
  clientes: {
    title: "Clientes",
    description: "Consulta y administración de clientes.",
    endpoint: "/clientes",
    stat: "stat-clientes"
  },

  alquileres: {
    title: "Alquileres",
    description: "Consulta y administración de alquileres.",
    endpoint: "/alquileres",
    stat: "stat-alquileres"
  },

  pagos: {
    title: "Pagos",
    description: "Consulta y administración de pagos.",
    endpoint: "/pagos",
    stat: "stat-pagos"
  },

  propietarios: {
    title: "Propietarios",
    description: "Consulta y administración de propietarios.",
    endpoint: "/propietarios",
    stat: "stat-propietarios"
  },

  domicilios: {
    title: "Domicilios",
    description: "Consulta y administración de domicilios.",
    endpoint: "/domicilios",
    stat: null
  }
};

let currentSection = "clientes";
let currentRecords = [];

/* =====================================================
   NORMALIZAR ROLES
===================================================== */

function obtenerRoles(usuario) {
  if (Array.isArray(usuario.roles)) {
    return usuario.roles.map(rol =>
      String(rol)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase()
        .trim()
    );
  }

  if (usuario.role) {
    return [String(usuario.role).toUpperCase().trim()];
  }

  return [];
}

/* =====================================================
   COMPROBAR SESIÓN Y PERMISOS
===================================================== */

function comprobarSesion() {
  const token = localStorage.getItem("token");
  const userString = localStorage.getItem("user");

  if (!token || !userString) {
    window.location.href = "login.html";
    return false;
  }

  let usuario;

  try {
    usuario = JSON.parse(userString);
  } catch {
    cerrarSesion();
    return false;
  }

  const roles = obtenerRoles(usuario);

  if (roles.includes("EMPLEADO")) {
    window.location.href = "empleado.html";
    return false;
  }

  if (roles.includes("SUPERADMIN") || roles.includes("ADMINISTRADOR")) {
    window.location.href = "admin.html";
    return false;
  }

  if (!roles.includes("GERENTE")) {
    cerrarSesion();
    return false;
  }

  mostrarUsuario(usuario);
  return true;
}

/* =====================================================
   MOSTRAR INFORMACIÓN DEL USUARIO
===================================================== */

function mostrarUsuario(usuario) {
  const nombreCompleto = [
    usuario.nombres,
    usuario.apellidos
  ].filter(Boolean).join(" ");

  const nombre = nombreCompleto ||
    usuario.nombre_usuario ||
    "Gerente";

  document.getElementById("user-name").textContent = nombre;
  document.getElementById("user-role").textContent = "Gerente";

  const inicial = nombre.charAt(0).toUpperCase();

  document.getElementById("user-avatar").textContent = inicial;
}

/* =====================================================
   CERRAR SESIÓN
===================================================== */

function cerrarSesion() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

function logout() {
  cerrarSesion();
}

/* =====================================================
   MENSAJES
===================================================== */

function showToast(message) {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toast-msg");

  text.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =====================================================
   OBTENER DATOS DEL BACKEND
===================================================== */

async function fetchRecords(endpoint) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API}${endpoint}`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    throw new Error(
      errorData.message ||
      errorData.mensaje ||
      `Error al consultar los datos (${response.status}).`
    );
  }

  const data = await response.json();

  // Permite trabajar con respuestas que devuelven
  // directamente un array o un objeto con una propiedad de datos.
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.registros)) return data.registros;
  if (Array.isArray(data.resultados)) return data.resultados;

  return [];
}

/* =====================================================
   CARGAR UNA SECCIÓN
===================================================== */

async function loadCurrentSection() {
  const section = sections[currentSection];

  const tbody = document.getElementById("records-tbody");

  tbody.innerHTML = `
    <tr>
      <td class="empty-cell">Cargando información...</td>
    </tr>
  `;

  try {
    currentRecords = await fetchRecords(section.endpoint);

    renderRecords();
    actualizarContador(section.stat, currentRecords.length);

  } catch (error) {
    currentRecords = [];

    tbody.innerHTML = `
      <tr>
        <td class="empty-cell"></td>
      </tr>
    `;

    tbody.querySelector(".empty-cell").textContent = error.message;

    actualizarContador(section.stat, 0);
    showToast(error.message);
  }
}

/* =====================================================
   ACTUALIZAR CONTADORES
===================================================== */

function actualizarContador(elementId, cantidad) {
  if (!elementId) return;

  const element = document.getElementById(elementId);

  if (element) {
    element.textContent = cantidad;
  }
}

/* =====================================================
   CAMBIAR DE SECCIÓN
===================================================== */

function showSection(sectionName) {
  if (!sections[sectionName]) return;

  currentSection = sectionName;

  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.section === sectionName
    );
  });

  const section = sections[sectionName];

  document.getElementById("section-title").textContent =
    section.title;

  document.getElementById("section-description").textContent =
    section.description;

  document.getElementById("search-input").value = "";

  loadCurrentSection();
}

/* =====================================================
   FORMATEAR NOMBRES DE COLUMNAS
===================================================== */

function formatColumnName(key) {
  const nombres = {
    id_cliente: "ID",
    id_alquiler: "ID",
    id_pago: "ID",
    id_propietario: "ID",
    id_domicilio: "ID",
    id_persona: "Persona",
    nombres: "Nombres",
    apellidos: "Apellidos",
    nombre: "Nombre",
    razon_social: "Razón social",
    nro_documento: "Documento",
    email: "Correo electrónico",
    telefono: "Teléfono",
    fecha_alta: "Fecha de alta",
    fecha_inicio: "Fecha de inicio",
    fecha_fin: "Fecha de finalización",
    estado: "Estado",
    estado_alquiler: "Estado",
    estado_pago: "Estado",
    monto: "Monto",
    calle: "Calle",
    numero: "Número",
    localidad: "Localidad",
    provincia: "Provincia",
    codigo_postal: "Código postal"
  };

  if (nombres[key]) return nombres[key];

  return key
    .replace(/^id_/, "ID ")
    .replace(/_/g, " ")
    .replace(/\b\w/g, letra => letra.toUpperCase());
}

/* =====================================================
   OBTENER VALOR DE UNA PROPIEDAD
===================================================== */

function obtenerValor(record, key) {
  const value = record[key];

  if (value === null || value === undefined || value === "") {
    return "-";
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

/* =====================================================
   MOSTRAR REGISTROS
===================================================== */

function renderRecords() {
  const tbody = document.getElementById("records-tbody");
  const thead = document.getElementById("records-thead");
  const search = document.getElementById("search-input")
    .value.toLowerCase()
    .trim();

  const filteredRecords = currentRecords.filter(record => {
    return Object.values(record).some(value => {
      if (value === null || value === undefined) return false;

      if (typeof value === "object") {
        return JSON.stringify(value).toLowerCase().includes(search);
      }

      return String(value).toLowerCase().includes(search);
    });
  });

  if (!filteredRecords.length) {
    thead.innerHTML = "";

    tbody.innerHTML = `
      <tr>
        <td class="empty-cell"></td>
      </tr>
    `;

    tbody.querySelector(".empty-cell").textContent =
      currentRecords.length
        ? "No se encontraron registros."
        : "No hay registros disponibles.";

    document.getElementById("results-count").textContent =
      "0 registros";

    return;
  }

  // Obtener columnas del primer registro.
  const hiddenFields = [
    "password_hash",
    "createdAt",
    "updatedAt"
  ];

  const columns = Object.keys(filteredRecords[0])
    .filter(key => !hiddenFields.includes(key))
    .slice(0, 6);

  // Encabezados.
  thead.innerHTML = "";

  const headerRow = document.createElement("tr");

  columns.forEach(key => {
    const th = document.createElement("th");
    th.textContent = formatColumnName(key);
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);

  // Filas.
  tbody.innerHTML = "";

  filteredRecords.forEach(record => {
    const row = document.createElement("tr");

    columns.forEach(key => {
      const td = document.createElement("td");
      td.textContent = obtenerValor(record, key);
      row.appendChild(td);
    });

    tbody.appendChild(row);
  });

  document.getElementById("results-count").textContent =
    `${filteredRecords.length} registros`;
}

/* =====================================================
   INICIO
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  if (!comprobarSesion()) return;

  showSection("clientes");
});
