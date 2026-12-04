## Recuperación y Restablecimiento de Contraseñas

Se incorporó una interfaz de recuperación de contraseñas integrada con el backend del Sistema de Gestión de Alquileres.

### Funcionalidades implementadas

- **Acceso a recuperación:** se agregó la opción para recuperar la contraseña desde la pantalla de inicio de sesión.
- **Solicitud por correo electrónico:** permite ingresar el correo asociado a la cuenta para solicitar un enlace de recuperación.
- **Página de restablecimiento:** se creó una nueva página `reset-password.html` para establecer una contraseña nueva.
- **Validación del token:** la página obtiene el token desde los parámetros de la URL y lo envía al backend para su validación.
- **Cambio de contraseña:** permite ingresar y confirmar la nueva contraseña mediante un formulario.
- **Integración con la API:** conexión con los endpoints de recuperación y restablecimiento de contraseñas.
- **Mensajes de respuesta:** se incorporaron mensajes para informar errores y confirmar las operaciones realizadas.

### Archivos incorporados

| Archivo | Descripción |
|---|---|
| `pages/reset-password.html` | Página para restablecer la contraseña. |
| `js/reset-password.js` | Lógica de validación e integración con la API. |
| `css/reset-password.css` | Estilos de la página de restablecimiento. |

También se realizaron las modificaciones necesarias en los archivos del login para incorporar el acceso a la recuperación de contraseña.

### Diseño e interfaz

- Se mantuvo el diseño visual original de la pantalla de inicio de sesión.
- Se conservaron los colores, estilos, tipografías y distribución de los paneles.
- Se incorporaron los elementos necesarios para solicitar la recuperación sin alterar la identidad visual existente.
- Se diseñó una interfaz independiente para el restablecimiento de contraseña.

### Integración con el backend

El frontend utiliza los siguientes endpoints:

- `POST /api/auth/forgot-password`: solicita el envío del correo de recuperación.
- `POST /api/auth/reset-password`: valida el token y permite establecer una nueva contraseña.

### Resultado

El usuario puede iniciar el proceso de recuperación desde el login, recibir un correo electrónico con un enlace personalizado y acceder a una página para establecer una nueva contraseña.

El proceso fue probado satisfactoriamente, verificando el restablecimiento de la contraseña y el posterior inicio de sesión con las nuevas credenciales.
