# VetCare — Proyecto Completo (Estación final)

Sistema de gestión para una clínica veterinaria, construido como proyecto integrador del curso **Fundamentos de Software** (CEIPA). Integra todo el núcleo del curso (POO, validaciones, UML, SQL/CRUD) en una sola aplicación full-stack real, con tres procesos independientes y desacoplados.

## Arquitectura

```
┌───────────────┐      HTTP/JSON       ┌───────────────┐      SQL       ┌───────────────┐
│   FRONTEND    │ ───────────────────> │    BACKEND    │ ─────────────> │  BASE DE DATOS│
│ React + Vite  │ <─────────────────── │     Flask     │ <───────────── │ MySQL (Docker)│
│ localhost:5173│                      │ localhost:5000│                │ localhost:3306│
└───────────────┘                      └───────────────┘                └───────────────┘
```

- **Frontend**: React + Vite + Tailwind CSS. Pantallas de Dueños, Mascotas y Citas (tabla + formulario + editar/eliminar), más Login, Registro, Perfil y un Panel con estadísticas. Solo habla con el backend vía `fetch()`.
- **Backend**: Flask con arquitectura en capas `routes → controllers → models`. Cada capa solo conoce a la vecina:
  - `routes/`: define las URLs y métodos HTTP, dirige el tráfico.
  - `controllers/`: valida los datos de entrada y aplica las reglas de negocio (ej. costo no negativo, FK existente, alcance por rol).
  - `models/`: única capa que habla con MySQL (consultas parametrizadas, nunca concatenación de strings).
- **Base de datos**: MySQL 8 corriendo en un contenedor Docker. Los datos persisten en el volumen `vetcare_datos` aunque se apague el contenedor.

## Autenticación y roles

El acceso requiere cuenta e inicio de sesión (JWT, expira en 24h). Hay dos roles:

| Rol | Acceso |
|---|---|
| **Veterinario** | Ve y gestiona todos los Dueños, Mascotas y Citas de la clínica. |
| **Cliente** | Se registra como dueño de mascota; solo ve y gestiona **sus propias** mascotas y citas. No puede acceder al listado de Dueños. |

Cuentas semilla (creadas por `init_db.py`):

| Rol | Email | Contraseña |
|---|---|---|
| Veterinario | `veterinario@vetcare.com` | `vetcare123` |
| Cliente | `cliente@vetcare.com` | `vetcare123` |

## Modelo de datos

- **Dueños** (`duenos`) — 1 dueño puede tener muchas mascotas.
- **Mascotas** (`mascotas`) — FK a `duenos`; 1 mascota puede tener muchas citas.
- **Citas** (`citas`) — FK a `mascotas`.
- **Usuarios** (`usuarios`) — cuentas de acceso (`rol`: `VETERINARIO` o `CLIENTE`); un usuario Cliente está vinculado 1:1 a un registro de `duenos` vía `id_dueno`.

## Cómo ejecutarlo (3 terminales, en este orden)

### 1. Base de datos (Docker)

```bash
# Primera vez (crea el contenedor):
docker run --name vetcare -e MYSQL_ROOT_PASSWORD=12345 -p 3306:3306 -v vetcare_datos:/var/lib/mysql -d mysql:8

# Siguientes veces, solo encenderlo:
docker start vetcare
```

Espera 10-20 segundos a que MySQL arranque.

### 2. Backend (en su propia terminal)

```bash
cd Proyecto_Completo/BACKEND
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python init_db.py            # crea la base "vetcare" y sus tablas (solo necesario una vez)
python app.py
```

Pruébalo en `http://localhost:5000/api/duenos/` — debe responder JSON.

### 3. Frontend (en otra terminal)

```bash
cd Proyecto_Completo/FRONTEND
npm install
npm run dev
```

Abre `http://localhost:5173` y usa la aplicación: crear, editar y eliminar en cada una de las 3 pantallas.

**Orden importante**: primero la base de datos, luego el backend, y por último el frontend. Si levantas el backend sin la base encendida, no podrá conectarse.

## Endpoints de la API

Todos los endpoints de negocio requieren el header `Authorization: Bearer <token>` (obtenido en el login).

| Recurso | GET (lista) | GET (uno) | POST | PUT | DELETE |
|---|---|---|---|---|---|
| Dueños *(solo veterinario)* | `/api/duenos/` | `/api/duenos/<id>` | `/api/duenos/` | `/api/duenos/<id>` | `/api/duenos/<id>` |
| Mascotas | `/api/mascotas/` | `/api/mascotas/<id>` | `/api/mascotas/` | `/api/mascotas/<id>` | `/api/mascotas/<id>` |
| Citas | `/api/citas/` | `/api/citas/<id>` | `/api/citas/` | `/api/citas/<id>` | `/api/citas/<id>` |

| Auth | Método | Ruta |
|---|---|---|
| Registro veterinario | POST | `/api/auth/registro/veterinario` |
| Registro cliente | POST | `/api/auth/registro/cliente` |
| Login | POST | `/api/auth/login` |
| Ver perfil | GET | `/api/auth/perfil` |
| Editar perfil | PUT | `/api/auth/perfil` |

## Estructura del repositorio

```
Proyecto_Completo/
├── BACKEND/
│   ├── app.py              # entrypoint Flask
│   ├── db.py                # conexión a MySQL
│   ├── init_db.py           # crea la BD, las tablas y datos semilla
│   ├── requirements.txt
│   ├── routes/
│   ├── controllers/
│   └── models/
└── FRONTEND/
    └── src/
        ├── api/              # wrappers fetch() al backend
        └── pages/            # pantallas Dueños, Mascotas, Citas
```
