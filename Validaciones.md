# Sistema de Gestión de Alquileres – Frontend

## Descripción general

Este proyecto corresponde al frontend de un sistema de gestión de alquileres de inmuebles. Su objetivo es permitir la administración y el seguimiento de las operaciones inmobiliarias mediante una interfaz web que se comunica con una API desarrollada con Node.js, Express y Prisma.

El sistema cuenta con diferentes paneles de administración según el rol del usuario autenticado: Superadmin, Gerente y Empleado. Cada uno dispone de funcionalidades y permisos específicos.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API para la comunicación con el backend
- LocalStorage para gestionar la sesión del usuario
- Visual Studio Code
- Live Server para ejecutar el frontend durante el desarrollo

## Paneles del sistema

### Superadmin

Tiene acceso completo a los módulos del sistema:

- Gestión de inmuebles.
- Gestión de clientes.
- Gestión de propietarios.
- Gestión de domicilios.
- Gestión de alquileres.
- Gestión de pagos.
- Administración de usuarios.
- Administración de roles y permisos.

### Gerente

Puede administrar los principales módulos operativos:

- Inmuebles.
- Clientes.
- Propietarios.
- Domicilios.
- Alquileres.
- Pagos.

No tiene acceso a la administración de usuarios, roles ni permisos.

### Empleado

Dispone de funcionalidades operativas limitadas:

- Consulta de inmuebles.
- Gestión de clientes.
- Gestión de alquileres.
- Gestión de pagos.

Sus operaciones están restringidas según los permisos asignados a su rol.

## Mejoras implementadas

### 1. Validaciones de formularios

Se incorporaron y unificaron validaciones en los formularios de los tres paneles (Superadmin, Gerente y Empleado).

Entre las mejoras realizadas se encuentran:

- Los campos numéricos solamente permiten ingresar números.
- Los campos destinados a importes admiten valores decimales.
- Los campos de identificación y contacto restringen el ingreso a caracteres numéricos.
- Se incorporaron controles para evitar el envío de valores numéricos inválidos.
- Se agregó una validación de edad mínima de 18 años para la fecha de nacimiento de las personas físicas.
- Se establecieron límites y controles en los campos correspondientes.
- Las validaciones se ejecutan tanto durante la carga de datos como antes de enviar los formularios al backend.

Estas mejoras permiten reducir errores de carga y mantener la consistencia de la información registrada.

### 2. Gestión de inmuebles

Se mejoraron los formularios y las operaciones relacionadas con los inmuebles, respetando las reglas de negocio establecidas en el backend.

Se contempla la selección de domicilios y propietarios disponibles, así como la consulta y modificación de los registros según los permisos del usuario.

### 3. Gestión de clientes y propietarios

Se adaptaron los formularios para contemplar personas físicas y jurídicas.

- Para personas físicas se solicitan nombres, apellidos y fecha de nacimiento.
- Para personas jurídicas se utiliza la razón social.
- Se incorporaron controles sobre documentos, teléfonos y datos de contacto.

### 4. Gestión de domicilios

Se mejoró la carga de domicilios mediante campos de selección y validaciones para los datos ingresados, incluyendo las listas de provincias disponibles.

### 5. Gestión de alquileres

Se incorporaron controles para seleccionar inmuebles y clientes disponibles, además de validar los datos correspondientes al contrato de alquiler.

Se mantiene la integración con las reglas de negocio del backend para controlar los estados de los inmuebles y los alquileres.

### 6. Gestión de pagos y abonos

Se mejoró el funcionamiento de los formularios de pagos para permitir registrar pagos parciales y múltiples abonos asociados a un mismo alquiler.

El sistema permite:

- Registrar un pago asociado a un alquiler.
- Registrar el primer abono.
- Agregar nuevos abonos al mismo pago.
- Seleccionar el método de pago.
- Registrar el importe y la descripción de cada abono.
- Consultar los pagos y sus detalles.
- Controlar los importes pendientes según la información devuelta por el backend.

Se mantiene la lógica existente para evitar superar el saldo pendiente y respetar los estados de los pagos.

### 7. Integración con el backend

El frontend se comunica con la API mediante solicitudes HTTP utilizando Fetch API.

La dirección base configurada para el entorno local es:

`http://localhost:3000/api`

Las solicitudes protegidas utilizan el token de autenticación almacenado durante el inicio de sesión.

Además, se respeta la separación de permisos establecida en el backend, evitando mostrar operaciones que no corresponden al rol autenticado.

## Estructura del proyecto

```text
Frontend-Parcial/
│
├── css/
│   ├── admin.css
│   ├── gerente.css
│   └── empleado.css
│
├── js/
│   ├── admin.js
│   ├── gerente.js
│   └── empleado.js
│
├── pages/
│   ├── admin.html
│   ├── gerente.html
│   └── empleado.html
│
└── README.md
```

## Ejecución del proyecto

1. Clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Verificar que el backend se encuentre iniciado y funcionando.
4. Ejecutar las páginas HTML utilizando la extensión Live Server.
5. Iniciar sesión con un usuario registrado en el sistema.
6. El sistema mostrará el panel correspondiente según el rol del usuario.

**Importante:** para que las funcionalidades estén disponibles, el backend debe estar ejecutándose y la base de datos debe encontrarse correctamente configurada.

## Objetivo de las mejoras

Las modificaciones realizadas buscan mejorar la experiencia de uso, la consistencia de los datos y la seguridad operativa del sistema.

Se trabajó especialmente en unificar las validaciones de los formularios de los tres roles, mejorar la gestión de pagos parciales y mantener una correcta integración entre el frontend y las reglas de negocio implementadas en el backend.

El resultado es una interfaz más consistente, organizada y adaptada a las necesidades de cada tipo de usuario.
