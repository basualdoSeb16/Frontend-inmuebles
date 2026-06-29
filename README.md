# Nombre del Proyecto: 

*** Biblioteca Virtual ***

## Integrantes del Grupo:

* Basualdo Sebastian
* Bulacio Ignacio Tomas
* Cordoba Bruno
* Cordoba Brenda

# Tecnologias usadas:

## Para el Frontend:

* HTML
* CSS
* JavaScript

## Estructura del Front-End

frontend/
├── index.html              ← catálogo
├── pages/                  
│   ├── login.html          ← inicio de sesion
│   ├── register.html       ← registro de nuevo usuario
│   └── admin.html          ← pagina de los administradores
├── css/
│   ├── auth.css            ← css login/register
│   ├── admin.css           ← css pagina admins
│   └── catalog.css         ← css catalogo
└── js/
    ├── login.js            → fetch a /api/auth/login, guarda token, redirige por rol
    ├── register.js         → fetch a /api/user, auto-login, redirige a index.html
    ├── admin.js            → fetch a los endpoints de user,categories,books
    └── catalog.js          → fetch a /api/books, solo usuarios con token
