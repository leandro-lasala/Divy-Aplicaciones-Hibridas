# Divy

Aplicación web Full Stack para registrar y administrar gastos. Proyecto final de **Aplicaciones Híbridas** (Diseño y Programación Web).

## Integrantes

Fatima Funes, Leandro Lasala, Micaela Carollo

## Descripción

Divy permite a cada usuario registrarse, iniciar sesión y cargar sus gastos (descripción, monto y categoría).

Todos los usuarios ven el listado completo de gastos. Cada gasto muestra quién lo cargó. Lo que cambia según el rol es quién puede editar o borrar:

- **Integrante:** solo edita y borra sus propios gastos.
- **Administrador:** edita y borra cualquier gasto y además ve la sección de usuarios.

## URLs públicas

- **Frontend (Vercel):** (https://divy-aplicaciones-hibridas.vercel.app/)
- **Backend (Render):** https://divy-api-u9fp.onrender.com


## Tecnologías utilizadas

**Frontend**
- React + Vite
- React Router
- Fetch API para comunicarse con el backend
- JavaScript y CSS

**Backend**
- Node.js + Express
- MongoDB Atlas + Mongoose
- cors
- dotenv

**Deploy**
- Vercel (frontend)
- Render (backend)
- MongoDB Atlas (base de datos)

## Arquitectura

```
React (Vercel)  ──fetch──>  API REST Express (Render)  ──Mongoose──>  MongoDB Atlas
```

```
/                       Frontend (React + Vite)
├── src/
│   ├── paginas/        Login, Registro, Home, AgregarGasto (crear y editar)
│   ├── servicios/      gastos.js y usuarios.js: los fetch a la API
│   └── hooks/          useSesion: lee el usuario guardado y protege las rutas
├── vercel.json         Redirige todas las rutas a index.html (React Router)
└── backend/            API REST (Node + Express)
    └── src/
        ├── index.js    Servidor, CORS, JSON y conexión
        ├── config/     Conexión a MongoDB
        ├── models/     Esquemas de usuario y gasto
        ├── controllers/ Lógica de cada endpoint
        └── routes/     Rutas /api/usuarios y /api/gastos
```

**Flujo de los datos:** el usuario hace una acción en React. El servicio hace un `fetch` a la API y la ruta de Express llama al controlador. El controlador usa el modelo de Mongoose para leer o escribir en MongoDB y responde un JSON, que React muestra en pantalla.

Al iniciar sesión, el usuario (`_id`, nombre, email, rol) se guarda en `localStorage`. En cada pedido de gastos se envía su `_id` y el backend busca su rol para decidir si puede modificar.

## Cómo ejecutarlo en local

Requisitos: Node.js y una base de MongoDB (Atlas o local).

**1. Backend**

```bash
cd backend
npm install
```

Crear `backend/.env`:

```
MONGODB_URI=mongodb+srv://USUARIO:CLAVE@CLUSTER.mongodb.net/divy
```

```bash
npm run dev
```

La API queda en `http://localhost:3000`.

**2. Frontend** (en otra terminal, desde la raíz)

```bash
npm install
npm run dev
```

La app queda en `http://localhost:5173`. En local, Vite redirige `/api` a `localhost:3000` (proxy en `vite.config.js`).

### Variables de entorno

| Dónde | Variable | Para qué |
|---|---|---|
| Backend (Render / `.env`) | `MONGODB_URI` | Conexión a MongoDB Atlas |
| Frontend (Vercel) | `VITE_API_URL` | URL del backend en producción |

## Endpoints de la API

Base: `https://divy-api-u9fp.onrender.com/api`

### Usuarios

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/usuarios/login` | Recibe `email` y `clave`. Devuelve el usuario con su rol |
| GET | `/usuarios` | Lista los usuarios, sin la clave |
| GET | `/usuarios/:uid` | Trae un usuario |
| POST | `/usuarios` | Crea un usuario. Si no se manda `rol`, queda `integrante` |
| PUT | `/usuarios/:uid` | Actualiza un usuario |
| DELETE | `/usuarios/:uid` | Elimina un usuario |

### Gastos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/gastos?usuario=ID` | Lista todos los gastos con los datos de quien lo cargó |
| GET | `/gastos/:gid` | Trae un gasto |
| POST | `/gastos` | Crea un gasto (`descripcion`, `monto`, `categoria`, `usuario`) |
| PUT | `/gastos/:gid?usuario=ID` | Edita un gasto (solo el dueño o un administrador) |
| DELETE | `/gastos/:gid?usuario=ID` | Borra un gasto (solo el dueño o un administrador) |

## Usuarios y roles para probar

| Rol | Email | Clave |
|---|---|---|
| Administrador | lean@test.com | 1234 |
| Integrante | matias@gmail.com | [1234] |
| Integrante | mica@gmail.com | [1234] |

Desde el Registro solo se crean integrantes. El rol de administrador se asigna directamente en la base de datos, así nadie puede darse permisos de administrador desde la app.

## Capturas

![Registro](capturas/register.png)
![Login](capturas/login.png)
![Home integrante](capturas/home.png)
![Home administrador](capturas/home-adm.png)
![Agregar gasto](capturas/gastos.png)