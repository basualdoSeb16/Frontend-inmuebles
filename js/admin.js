
const API = "http://localhost:3000/api";

/* =========================================================
   CONFIGURACIÓN DE MÓDULOS
========================================================= */

const modules = {
  inmuebles: {
    title: "Inmuebles",
    endpoint: "inmuebles",
    fields: [
      { name: "id_domicilio", label: "ID domicilio", type: "number", required: true },
      { name: "id_propietario", label: "Propietario", type: "select", source: "propietarios", sourceLabel: "persona", required: true },
      { name: "tipo_inmueble", label: "Tipo de inmueble", type: "select", options: ["CASA", "DEPARTAMENTO", "LOCAL", "OFICINA", "TERRENO", "OTRO"], required: true },
      { name: "descripcion", label: "Descripción", type: "textarea" },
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
    fields: [
      { name: "tipo_persona", label: "Tipo de persona", type: "select", options: ["FISICA", "JURIDICA"], required: true },
      { name: "tipo_documento", label: "Tipo de documento", type: "select", options: ["DNI", "CUIT", "CUIL", "PASAPORTE", "OTRO"], required: true },
      { name: "nro_documento", label: "Número de documento", type: "text", required: true },
      { name: "nombres", label: "Nombres", type: "text" },
      { name: "apellidos", label: "Apellidos", type: "text" },
      { name: "razon_social", label: "Razón social", type: "text" },
      { name: "telefono", label: "Teléfono", type: "text" },
      { name: "email", label: "Correo electrónico", type: "email" },
      { name: "observaciones", label: "Observaciones", type: "textarea" }
    ]
  },

  domicilios: {
    title: "Domicilios",
    endpoint: "domicilios",
    fields: [
      { name: "id_persona", label: "ID persona", type: "number", required: true },
      { name: "tipo_domicilio", label: "Tipo de domicilio", type: "select", options: ["PARTICULAR", "LEGAL", "COMERCIAL", "OTRO"] },
      { name: "calle", label: "Calle", type: "text", required: true },
      { name: "numero", label: "Número", type: "text" },
      { name: "piso", label: "Piso", type: "text" },
      { name: "departamento", label: "Departamento", type: "text" },
      { name: "localidad", label: "Localidad", type: "text", required: true },
      { name: "provincia", label: "Provincia", type: "text", required: true },
      { name: "codigo_postal", label: "Código postal", type: "text" },
      { name: "referencia", label: "Referencia", type: "textarea" }
    ]
  },

  alquileres: {
    title: "Alquileres",
    endpoint: "alquileres",
    fields: [
      { name: "id_inmueble", label: "ID inmueble", type: "number", required: true },
      { name: "id_cliente", label: "ID cliente", type: "number", required: true },
      { name: "fecha_inicio", label: "Fecha de inicio", type: "date", required: true },
      { name: "fecha_fin", label: "Fecha de finalización", type: "date" },
      { name: "fecha_reserva", label: "Fecha de reserva", type: "date" },
      { name: "monto_acordado", label: "Monto acordado", type: "number", required: true },
      { name: "moneda", label: "Moneda", type: "select", options: ["ARS", "USD"] },
      { name: "frecuencia_pago", label: "Frecuencia de pago", type: "select", options: ["MENSUAL", "QUINCENAL", "SEMANAL", "DIARIA"] },
      { name: "estado_alquiler", label: "Estado", type: "select", options: ["PENDIENTE", "VIGENTE", "FINALIZADO", "CANCELADO"] },
      { name: "observaciones", label: "Observaciones", type: "textarea" }
    ]
  },

  pagos: {
    title: "Pagos",
    endpoint: "pagos",
    fields: [
      { name: "id_alquiler", label: "ID alquiler", type: "number", required: true },
      { name: "monto_total", label: "Monto total", type: "number", required: true },
      { name: "fecha_vencimiento", label: "Fecha de vencimiento", type: "date" },
      { name: "observaciones", label: "Observaciones", type: "textarea" }
    ]
  }
};

modules.users = {
  title: "Usuarios",
  endpoint: "user",
  readOnly: false,
  fields: [
    { name: "id_persona", label: "ID persona", type: "number", required: true },
    { name: "nombre_usuario", label: "Nombre de usuario", type: "text", required: true },
    { name: "password", label: "Contraseña", type: "password", required: true },
    { name: "id_rol", label: "ID rol", type: "number", required: true }
  ]
};

modules.roles = {
  title: "Roles",
  endpoint: "roles",
  fields: [
    { name: "nombre_rol", label: "Nombre del rol", type: "text", required: true },
    { name: "descripcion", label: "Descripción", type: "textarea" }
  ]
};

modules.permisos = {
  title: "Permisos",
  endpoint: "permisos",
  fields: []
};

/* =========================================================
   PERMISOS POR ROL
========================================================= */

const sectionsByRole = {
  Superadmin: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos", "users", "roles", "permisos"
  ],
  Gerente: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos"
  ],
  Empleado: [
    "inmuebles", "clientes", "alquileres", "pagos"
  ]
};

const createByRole = {
  Superadmin: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos", "roles"
  ],
  Gerente: [
    "inmuebles", "clientes", "propietarios", "domicilios",
    "alquileres", "pagos"
  ],
  Empleado: ["clientes", "alquileres", "pagos"]
};

/* =========================================================
   ESTADO GLOBAL
========================================================= */

let currentSection = "inmuebles";
let currentUser = null;
let currentRole = "";
let currentRecords = [];
let editingId = null;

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
    currentRole = currentUser.roles?.[0] || currentUser.role || "";

    configureUserInterface();
    configureNavigation();

    await loadDashboard();
    await showSection("inmuebles");
  } catch (error) {
    console.error("Error al iniciar el panel:", error);
    showToast("No se pudo iniciar el panel", "error");
  }
});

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
      data.mensaje || data.message || `Error HTTP ${response.status}`
    );
  }

  return data;
}

function extractRecords(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.registros)) return data.registros;
  if (Array.isArray(data.resultado)) return data.resultado;
  return [];
}

/* =========================================================
   INTERFAZ DEL USUARIO
========================================================= */

function configureUserInterface() {
  const userName = document.getElementById("user-name");

  if (userName) {
    userName.textContent =
      `${currentUser.nombres || ""} ${currentUser.apellidos || ""}`.trim()
      || currentUser.nombre_usuario
      || "Usuario";
  }

  const userRole = document.getElementById("user-role");

  if (userRole) {
    userRole.textContent = currentRole;
  }
}

function configureNavigation() {
  document.querySelectorAll("[data-section]").forEach(button => {
    const section = button.dataset.section;

    if (!sectionsByRole[currentRole]?.includes(section)) {
      button.style.display = "none";
    }

    button.addEventListener("click", () => showSection(section));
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

  document.querySelectorAll("[data-section]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.section === name
    );
  });

  const title = document.getElementById("section-title");

  if (title) {
    title.textContent = modules[name].title;
  }

  const btnAdd = document.getElementById("btn-add");
  const puedeCrear =
    createByRole[currentRole]?.includes(name) &&
    !modules[name].readOnly;

  if (btnAdd) {
    btnAdd.style.display = puedeCrear ? "" : "none";
    btnAdd.textContent =
      name === "permisos" ? "+ Asignar permiso" : "+ Agregar";
  }

  const tableHead = document.getElementById("records-thead");
  const tableBody = document.getElementById("records-tbody");

  if (tableHead) tableHead.innerHTML = "";
  if (tableBody) tableBody.innerHTML = "";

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
   MOSTRAR REGISTROS EN LA TABLA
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

  // Detectar si estamos mostrando clientes o propietarios.
  const mostrarPersona = ["clientes", "propietarios"].includes(currentSection);

  // Preparar las filas con los datos de la persona.
  const filas = records.map(record => {
    const fila = {};

    if (mostrarPersona) {
      const persona = record.persona || {};

      fila["Nombre"] = persona.nombres || "-";
      fila["Apellido"] = persona.apellidos || "-";
      fila["Razón social"] = persona.razon_social || "-";
      fila["Documento"] = persona.nro_documento || "-";
    }

    // Agregar el resto de los campos del registro.
    Object.entries(record).forEach(([key, value]) => {
      if (key !== "persona" && (typeof value !== "object" || value === null)) {
        fila[formatLabel(key)] = formatValue(value);
      }
    });

    return fila;
  });

  const keys = Object.keys(filas[0]);

  tableHead.innerHTML = `
    <tr>
      ${keys.map(key => `<th>${escapeHTML(key)}</th>`).join("")}
      <th>Acciones</th>
    </tr>
  `;

  tableBody.innerHTML = filas.map((fila, index) => `
    <tr>
      ${keys.map(key => `
        <td>${escapeHTML(fila[key])}</td>
      `).join("")}
      <td>${renderActions(records[index])}</td>
    </tr>
  `).join("");
}

function renderActions(record) {
  const id = getRecordId(record);

  if (!id) return "";

  const puedeEditar =
    currentRole !== "Empleado" &&
    currentSection !== "permisos";

  const puedeEliminar =
    ["Superadmin", "Gerente"].includes(currentRole) &&
    currentSection !== "permisos";

  return `
    ${puedeEditar
      ? `<button type="button" onclick="editRecord('${id}')">Editar</button>`
      : ""}
    ${puedeEliminar
      ? `<button type="button" onclick="deleteRecord('${id}')">Eliminar</button>`
      : ""}
  `;
}

function getRecordId(record) {
  return (
    record.id_inmueble ??
    record.id_cliente ??
    record.id_propietario ??
    record.id_domicilio ??
    record.id_alquiler ??
    record.id_pago ??
    record.id_usuario ??
    record.id_rol ??
    record.id
  );
}

function formatLabel(value) {
  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, letter => letter.toUpperCase());
}

function formatValue(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "boolean") return value ? "Sí" : "No";
  return String(value);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* =========================================================
   FORMULARIOS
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

  const title = document.getElementById("modal-title");
  const form = document.getElementById("record-form");

  if (title) {
    title.textContent = `Agregar ${modules[currentSection].title}`;
  }

  if (form) form.reset();

  await renderFormFields();

  document.getElementById("modal-record")?.classList.add("active");
}

async function editRecord(id) {
  try {
    const record = currentRecords.find(item =>
      String(getRecordId(item)) === String(id)
    );

    if (!record) return;

    editingId = id;

    const title = document.getElementById("modal-title");

    if (title) {
      title.textContent = `Editar ${modules[currentSection].title}`;
    }

    await renderFormFields(record);

    document.getElementById("modal-record")?.classList.add("active");
  } catch (error) {
    showToast(error.message, "error");
  }
}

async function renderFormFields(record = {}) {
  const container = document.getElementById("record-fields");
  if (!container) return;

  container.innerHTML = "";

  const fields = modules[currentSection].fields;

  for (const field of fields) {
    const wrapper = document.createElement("div");
    wrapper.className = "field";

    const label = document.createElement("label");
    label.textContent = field.label;

    let input;

    if (field.type === "textarea") {
      input = document.createElement("textarea");
    } else if (field.type === "select") {
      input = document.createElement("select");

      if (field.options) {
        input.innerHTML = `
          <option value="">Seleccionar...</option>
          ${field.options.map(option =>
            `<option value="${escapeHTML(option)}">${escapeHTML(option)}</option>`
          ).join("")}
        `;
      } else if (field.source) {
        await loadSelectOptions(input, field);
      }
    } else {
      input = document.createElement("input");
      input.type = field.type || "text";
    }

    input.name = field.name;
    input.id = `field-${field.name}`;
    input.required = Boolean(field.required);

    if (record[field.name] !== undefined && record[field.name] !== null) {
      input.value = field.type === "date"
        ? String(record[field.name]).slice(0, 10)
        : record[field.name];
    }

    wrapper.appendChild(label);
    wrapper.appendChild(input);
    container.appendChild(wrapper);
  }
}

async function loadSelectOptions(select, field) {
  try {
    const data = await apiRequest(modules[field.source].endpoint);
    const records = extractRecords(data);

    select.innerHTML = `<option value="">Seleccionar...</option>`;

    records.forEach(record => {
      const option = document.createElement("option");
      option.value = record.id_propietario ?? record.id_rol ?? record.id;

      if (field.sourceLabel === "persona") {
        const persona = record.persona || {};
        option.textContent =
          `${persona.nombres || ""} ${persona.apellidos || ""}`.trim()
          || persona.razon_social
          || `Registro ${option.value}`;
      } else {
        option.textContent =
          record.nombre_rol ||
          record.nombre_usuario ||
          `Registro ${option.value}`;
      }

      select.appendChild(option);
    });
  } catch (error) {
    console.error("Error al cargar opciones:", error);
    select.innerHTML = `<option value="">No se pudieron cargar las opciones</option>`;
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
  const formData = new FormData(form);
  const body = {};

  for (const [key, value] of formData.entries()) {
    if (value !== "") {
      body[key] = value;
    }
  }

  for (const field of modules[currentSection].fields) {
    if (field.type === "number" && body[field.name] !== undefined) {
      body[field.name] = Number(body[field.name]);
    }
  }

  if (currentSection === "users" && editingId) {
    delete body.password;
    delete body.id_persona;
  }

  try {
    const endpoint = modules[currentSection].endpoint;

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
  if (!confirm("¿Estás seguro de que querés eliminar este registro?")) {
    return;
  }

  try {
    await apiRequest(`${modules[currentSection].endpoint}/${id}`, {
      method: "DELETE"
    });

    showToast("Registro eliminado correctamente");
    await loadRecords();
    await loadDashboard();
  } catch (error) {
    showToast(error.message, "error");
  }
}

/* =========================================================
   PERMISOS
========================================================= */

async function openPermissionModal() {
  const container = document.getElementById("record-fields");
  const title = document.getElementById("modal-title");

  if (!container) return;

  if (title) title.textContent = "Asignar permiso a un rol";

  try {
    const rolesData = await apiRequest("roles");
    const permisosData = await apiRequest("permisos");

    const roles = extractRecords(rolesData);
    const permisos = extractRecords(permisosData);

    container.innerHTML = `
      <div class="field">
        <label for="permission-role">Rol</label>
        <select id="permission-role" required>
          <option value="">Seleccionar rol...</option>
          ${roles.map(role => `
            <option value="${role.id_rol}">
              ${escapeHTML(role.nombre_rol)}
            </option>
          `).join("")}
        </select>
      </div>

      <div class="field">
        <label for="permission-permission">Permiso</label>
        <select id="permission-permission" required>
          <option value="">Seleccionar permiso...</option>
          ${permisos.map(permission => `
            <option value="${permission.id_permiso}">
              ${escapeHTML(permission.nombre_permiso || permission.codigo_permiso || permission.id_permiso)}
            </option>
          `).join("")}
        </select>
      </div>
    `;

    document.getElementById("modal-record")?.classList.add("active");
  } catch (error) {
    showToast(error.message, "error");
  }
}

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
    showToast(error.message, "error");
  }
}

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
        <th>Permisos</th>
      </tr>
    `;

    let rows = "";

    for (const role of roles) {
      const data = await apiRequest(`permisos/roles/${role.id_rol}/permisos`);
      const permissions = extractRecords(data);

      rows += `
        <tr>
          <td>${escapeHTML(role.nombre_rol)}</td>
          <td>
            ${permissions.map(permission =>
              escapeHTML(permission.nombre_permiso || permission.codigo_permiso || "")
            ).join(", ") || "Sin permisos"}
          </td>
        </tr>
      `;
    }

    container.innerHTML = rows || `
      <tr><td colspan="2">No hay permisos asignados.</td></tr>
    `;
  } catch (error) {
    console.error("Error al cargar permisos:", error);
    showToast(error.message, "error");
  }
}

/* =========================================================
   PANEL PRINCIPAL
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
      console.error(`Error en ${item.endpoint}:`, error);
    }
  }
}

/* =========================================================
   BUSCADOR
========================================================= */

document.getElementById("search-records")?.addEventListener("input", event => {
  const search = event.target.value.toLowerCase();

  const filtered = currentRecords.filter(record => {
    const valores = [
      ...Object.values(record).filter(value =>
        typeof value !== "object" || value === null
      )
    ];

    // Incluir también nombres y apellidos en la búsqueda.
    if (record.persona) {
      valores.push(
        record.persona.nombres,
        record.persona.apellidos,
        record.persona.razon_social,
        record.persona.nro_documento
      );
    }

    return valores.some(value =>
      String(value ?? "").toLowerCase().includes(search)
    );
  });

  renderRecords(filtered);
});

/* =========================================================
   MODALES Y NOTIFICACIONES
========================================================= */

function closeModal() {
  document.getElementById("modal-record")?.classList.remove("active");
  editingId = null;
}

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
