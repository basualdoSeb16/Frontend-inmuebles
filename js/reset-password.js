
const API = "http://localhost:3000/api";

const form = document.getElementById("resetForm");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const message = document.getElementById("message");

const params = new URLSearchParams(window.location.search);
const token = params.get("token");

if (!token) {
    message.textContent = "El enlace no contiene un token válido.";
    form.querySelector("button").disabled = true;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (password !== confirmPassword) {
        message.textContent = "Las contraseñas no coinciden.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "La contraseña debe tener al menos 8 caracteres.";
        return;
    }

    try {
        const response = await fetch(`${API}/auth/reset-password`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                token,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.mensaje || "No se pudo restablecer la contraseña.");
        }

        message.textContent = data.mensaje || "Contraseña actualizada correctamente.";

        form.reset();
        form.querySelector("button").disabled = true;

    } catch (error) {
        message.textContent = error.message;
    }
});
