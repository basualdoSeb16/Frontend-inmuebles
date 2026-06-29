const API = 'http://localhost:3000';

/* ── Helpers UI ── */
function showAlert(id, type, message) {
  const el = document.getElementById(id);
  document.querySelectorAll('.alert').forEach(a => a.classList.remove('show'));
  if (message) document.getElementById(id + '-msg').textContent = message;
  el.className = `alert ${type} show`;
}

function setLoading(loading) {
  const btn     = document.getElementById('btn-login');
  const spinner = document.getElementById('login-spinner');
  const text    = document.getElementById('login-btn-text');
  btn.disabled         = loading;
  spinner.style.display = loading ? 'block' : 'none';
  text.style.opacity   = loading ? '0.6' : '1';
}

/* ── Toggle contraseña ── */
document.getElementById('toggle-pass').addEventListener('click', function () {
  const input = document.getElementById('login-password');
  const show  = input.type === 'password';
  input.type   = show ? 'text' : 'password';
  this.textContent = show ? '🙈' : '👁';
});

/* ── Login ── */
async function handleLogin() {
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    showAlert('login-error', 'error', 'Completa todos los campos.');
    return;
  }

  setLoading(true);

  try {
    const res  = await fetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Credenciales incorrectas');

    /* Guardar token y usuario */
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user ?? data));

    showAlert('login-success', 'success');

    /* Redirigir según rol */
    setTimeout(() => {
      const user = JSON.parse(localStorage.getItem('user'));
      const role = (user?.role ?? user?.roles ?? '').toUpperCase();
      if (role === 'ADMIN' || role === 'SUPERADMIN') {
        window.location.href = 'admin.html';
      } else {
        window.location.href = '../index.html';
      }
    }, 1000);

  } catch (err) {
    showAlert('login-error', 'error', err.message);
  } finally {
    setLoading(false);
  }
}

/* ── Eventos ── */
document.getElementById('btn-login').addEventListener('click', handleLogin);

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleLogin();
});

/* ── Si ya hay sesión activa, redirigir ── */
(function checkSession() {
  const token = localStorage.getItem('token');
  if (!token) return;
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = (user?.role ?? user?.roles ?? '').toUpperCase();
  if (role === 'ADMIN' || role === 'SUPERADMIN') {
    window.location.href = 'admin.html';
  } else {
    window.location.href = '../index.html';
  }
})();
