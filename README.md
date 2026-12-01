# Frontend – Sistema Web de Gestión de Alquileres

## Descripción del proyecto

Este proyecto corresponde al frontend de un Sistema Web de Gestión de Alquileres, desarrollado para facilitar la administración de inmuebles, clientes, propietarios, alquileres y pagos.

La aplicación permite que los usuarios ingresen al sistema mediante un inicio de sesión y accedan a diferentes funcionalidades según el rol que tengan asignado.

El objetivo es ofrecer una interfaz sencilla, organizada y fácil de utilizar para gestionar la información de manera centralizada.

## Tecnologías utilizadas

- HTML5: estructura de las páginas.
- CSS3: diseño y estilos de la interfaz.
- JavaScript: funcionalidades e interacción con el usuario.
- Fetch API: comunicación con el backend.
- Visual Studio Code: entorno de desarrollo.

## Estructura del proyecto

```text
Frontend-Parcial/
│
├── css/
│   ├── admin.css
│   ├── auth.css
│   ├── empleado.css
│   └── gerente.css
│
├── js/
│   ├── admin.js
│   ├── login.js
│   ├── empleado.js
│   └── gerente.js
│
├── pages/
│   ├── login.html
│   ├── admin.html
│   ├── gerente.html
│   └── empleado.html
│
└── README.md
```

## Roles del sistema

El sistema cuenta con tres perfiles de usuario:

### Administrador
- Acceso completo a los módulos del sistema.
- Gestión de inmuebles, clientes y propietarios.
- Administración de alquileres y pagos.
- Gestión de usuarios, roles y permisos.
- Cancelación de pagos.

### Gerente
- Consulta y gestión de clientes.
- Gestión de alquileres y pagos.
- Administración de propietarios y domicilios.
- Puede cancelar pagos.
- No puede crear usuarios ni asignar roles.

### Empleado
- Consulta y gestión de clientes.
- Consulta y gestión de alquileres.
- Registro y edición de pagos.
- No puede eliminar registros ni cancelar pagos.
- No puede administrar usuarios, roles, propietarios ni domicilios.

## Comunicación con el backend

El frontend se comunica con una API REST desarrollada con Node.js y Express.

La dirección base de la API utilizada durante el desarrollo es:

```javascript
http://localhost:3000/api
```

La autenticación se realiza mediante un inicio de sesión que devuelve un token de acceso. Este token se utiliza para realizar las solicitudes protegidas al backend.

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/basualdoSeb16/Frontend-inmuebles.git
```

2. Ingresar a la carpeta:

```bash
cd Frontend-Parcial
```

3. Abrir el proyecto en Visual Studio Code:

```bash
code .
```

4. Ejecutar el archivo `pages/login.html` utilizando la extensión **Live Server**.

5. Verificar que el backend esté iniciado y disponible en el puerto 3000.

## Autoría

Proyecto académico desarrollado en el marco de la Tecnicatura Universitaria en Programación – UTN FRT.

**Año:** 2026
