const API = 'http://localhost:3000';

/* ── Helpers UI ── */
function showAlert(id, type, message) {
  const el = document.getElementById(id);
  document.querySelectorAll('.alert').forEach(a => a.classList.remove('show'));
  if (message) document.getElementById(id + '-msg').textContent = message;
  el.className = `alert ${type} show`;
}

function setLoading(loading) {
  const btn     = document.getElementById('btn-register');
  const spinner = document.getElementById('register-spinner');
  const text    = document.getElementById('register-btn-text');
  btn.disabled         = loading;
  spinner.style.display = loading ? 'block' : 'none';
  text.style.opacity   = loading ? '0.6' : '1';
}

/* ── Toggle contraseña ── */
document.getElementById('toggle-pass').addEventListener('click', function () {
  const input = document.getElementById('reg-password');
  const show  = input.type === 'password';
  input.type       = show ? 'text' : 'password';
  this.textContent = show ? '🙈' : '👁';
});

/* ── Registro ── */
async function handleRegister() {
  const name     = document.getElementById('reg-name').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;

  if (!name || !email || !password) {
    showAlert('register-error', 'error', 'Completa todos los campos.');
    return;
  }

  if (password.length < 6) {
    showAlert('register-error', 'error', 'La contraseña debe tener al menos 6 caracteres.');
    return;
  }

  setLoading(true);

  try {
    const res  = await fetch(`${API}/api/user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'No se pudo crear la cuenta');

    showAlert('register-success', 'success');

    /* Auto-login tras el registro */
    setTimeout(async () => {
      try {
        const loginRes  = await fetch(`${API}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const loginData = await loginRes.json();

        if (loginRes.ok) {
          localStorage.setItem('token', loginData.token);
          localStorage.setItem('user', JSON.stringify(loginData.user ?? loginData));
          window.location.href = '../index.html';
        } else {
          window.location.href = 'login.html';
        }
      } catch {
        window.location.href = 'login.html';
      }
    }, 1200);

  } catch (err) {
    showAlert('register-error', 'error', err.message);
  } finally {
    setLoading(false);
  }
}

/* ── Eventos ── */
document.getElementById('btn-register').addEventListener('click', handleRegister);

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleRegister();
});

/* ── Si ya hay sesión activa, redirigir ── */
(function checkSession() {
  const token = localStorage.getItem('token');
  if (!token) return;
  window.location.href = '../index.html';
})();
