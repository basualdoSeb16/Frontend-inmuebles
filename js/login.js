
const API = "http://localhost:3000";

/* =====================================================
   MENSAJES DE ALERTA
===================================================== */

function showAlert(id, type, message) {
  const el = document.getElementById(id);

  if (!el) return;

  document.querySelectorAll(".alert").forEach((alert) => {
    alert.classList.remove("show");
  });

  const messageElement = document.getElementById(`${id}-msg`);

  if (message && messageElement) {
    messageElement.textContent = message;
  }

  el.className = `alert ${type} show`;
}

/* =====================================================
   ESTADO DE CARGA DEL LOGIN
===================================================== */

function setLoading(loading) {
  const btn = document.getElementById("btn-login");
  const spinner = document.getElementById("login-spinner");
  const text = document.getElementById("login-btn-text");

  if (btn) btn.disabled = loading;

  if (spinner) {
    spinner.style.display = loading ? "block" : "none";
  }

  if (text) {
    text.style.opacity = loading ? "0.6" : "1";
    text.textContent = loading ? "Ingresando..." : "Ingresar al sistema";
  }
}

/* =====================================================
   ESTADO DE CARGA DE RECUPERACIÓN
===================================================== */

function setRecoveryLoading(loading) {
  const btn = document.getElementById("btn-recovery");
  const spinner = document.getElementById("recovery-spinner");
  const text = document.getElementById("recovery-btn-text");

  if (btn) btn.disabled = loading;

  if (spinner) {
    spinner.style.display = loading ? "block" : "none";
  }

  if (text) {
    text.style.opacity = loading ? "0.6" : "1";
    text.textContent = loading
      ? "Enviando..."
      : "Enviar enlace de recuperación";
  }
}

/* =====================================================
   CAMBIAR ENTRE LOGIN Y RECUPERACIÓN
===================================================== */

const loginSection = document.getElementById("login-section");
const recoverySection = document.getElementById("recovery-section");

function mostrarRecuperacion() {
  loginSection.hidden = true;
  recoverySection.hidden = false;

  document.querySelectorAll(".alert").forEach((alert) => {
    alert.classList.remove("show");
  });

  document.getElementById("recovery-email").focus();
}

function mostrarLogin() {
  recoverySection.hidden = true;
  loginSection.hidden = false;

  document.querySelectorAll(".alert").forEach((alert) => {
    alert.classList.remove("show");
  });
}

document
  .getElementById("show-recovery")
  ?.addEventListener("click", mostrarRecuperacion);

document
  .getElementById("back-to-login")
  ?.addEventListener("click", mostrarLogin);

/* =====================================================
   MOSTRAR U OCULTAR CONTRASEÑA
===================================================== */

const togglePass = document.getElementById("toggle-pass");

if (togglePass) {
  togglePass.addEventListener("click", function () {
    const input = document.getElementById("login-password");

    if (!input) return;

    const mostrar = input.type === "password";

    input.type = mostrar ? "text" : "password";
    this.textContent = mostrar ? "🙈" : "👁";
  });
}

/* =====================================================
   NORMALIZAR ROLES
===================================================== */

function obtenerRoles(usuario) {
  if (Array.isArray(usuario.roles)) {
    return usuario.roles.map((rol) =>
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
   REDIRECCIÓN SEGÚN ROL
===================================================== */

function redirigirSegunRol(usuario) {
  const roles = obtenerRoles(usuario);

  if (roles.includes("EMPLEADO")) {
    window.location.href = "empleado.html";
    return;
  }

  if (roles.includes("GERENTE")) {
    window.location.href = "gerente.html";
    return;
  }

  if (
    roles.includes("SUPERADMIN") ||
    roles.includes("ADMINISTRADOR")
  ) {
    window.location.href = "admin.html";
    return;
  }

  showAlert(
    "login-error",
    "error",
    "El usuario no tiene un rol reconocido."
  );
}

/* =====================================================
   INICIAR SESIÓN
===================================================== */

async function handleLogin() {
  const identificador = document
    .getElementById("login-email")
    .value.trim();

  const password = document
    .getElementById("login-password")
    .value;

  if (!identificador || !password) {
    showAlert(
      "login-error",
      "error",
      "Completá todos los campos."
    );
    return;
  }

  const datosLogin = { password };

  if (identificador.includes("@")) {
    datosLogin.email = identificador;
  } else {
    datosLogin.nombre_usuario = identificador;
  }

  setLoading(true);

  try {
    const res = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datosLogin)
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(
        data.message ||
        data.mensaje ||
        "No se pudo iniciar sesión."
      );
    }

    if (!data.token || !data.usuario) {
      throw new Error(
        "La respuesta del servidor no tiene el formato esperado."
      );
    }

    const roles = obtenerRoles(data.usuario);

    if (
      !roles.includes("EMPLEADO") &&
      !roles.includes("SUPERADMIN") &&
      !roles.includes("ADMINISTRADOR") &&
      !roles.includes("GERENTE")
    ) {
      throw new Error("El usuario no tiene un rol reconocido.");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.usuario));

    showAlert(
      "login-success",
      "success",
      "Inicio de sesión correcto. Redirigiendo..."
    );

    setTimeout(() => {
      redirigirSegunRol(data.usuario);
    }, 800);

  } catch (error) {
    showAlert("login-error", "error", error.message);

  } finally {
    setLoading(false);
  }
}

/* =====================================================
   SOLICITAR RECUPERACIÓN DE CONTRASEÑA
===================================================== */

async function handleRecovery(event) {
  event.preventDefault();

  const email = document
    .getElementById("recovery-email")
    .value.trim();

  if (!email) {
    showAlert(
      "recovery-error",
      "error",
      "Ingresá tu correo electrónico."
    );
    return;
  }

  setRecoveryLoading(true);

  try {
    const res = await fetch(`${API}/api/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(
        data.message ||
        data.mensaje ||
        data.error ||
        "No se pudo procesar la solicitud."
      );
    }

    showAlert(
      "recovery-success",
      "success",
      data.mensaje ||
      data.message ||
      "Si el correo está registrado, recibirás un enlace para recuperar tu contraseña."
    );

    document.getElementById("recovery-form").reset();

  } catch (error) {
    showAlert(
      "recovery-error",
      "error",
      error.message
    );

  } finally {
    setRecoveryLoading(false);
  }
}

/* =====================================================
   EVENTOS
===================================================== */

const loginButton = document.getElementById("btn-login");

if (loginButton) {
  loginButton.addEventListener("click", handleLogin);
}

document
  .getElementById("recovery-form")
  ?.addEventListener("submit", handleRecovery);

document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;

  if (!recoverySection.hidden) {
    return;
  }

  handleLogin();
});

/* =====================================================
   COMPROBAR SESIÓN EXISTENTE
===================================================== */

(function checkSession() {
  const token = localStorage.getItem("token");
  const usuarioGuardado = localStorage.getItem("user");

  if (!token || !usuarioGuardado) return;

  try {
    const usuario = JSON.parse(usuarioGuardado);

    if (obtenerRoles(usuario).length > 0) {
      redirigirSegunRol(usuario);
    }

  } catch (error) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
})();

