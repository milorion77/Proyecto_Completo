# init_db.py - crea la base de datos vetcare y sus tablas en MySQL
import os
import mysql.connector
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash

load_dotenv()

HOST = os.getenv("DB_HOST", "127.0.0.1")
PORT = int(os.getenv("DB_PORT", "3306"))
USER = os.getenv("DB_USER", "root")
PASSWORD = os.getenv("DB_PASSWORD", "12345")
DB_NAME = os.getenv("DB_NAME", "vetcare")

# 1. Conectar sin seleccionar base de datos y crearla si no existe
conexion = mysql.connector.connect(host=HOST, port=PORT, user=USER, password=PASSWORD)
cursor = conexion.cursor()
cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME};")
cursor.execute(f"USE {DB_NAME};")

# 2. Crear las tablas (con PK y FK)
cursor.execute("""
CREATE TABLE IF NOT EXISTS duenos (
    id_dueno INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(30),
    email VARCHAR(100)
);
""")

cursor.execute("""
CREATE TABLE IF NOT EXISTS mascotas (
    id_mascota INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raza VARCHAR(50),
    edad INT,
    id_dueno INT,
    FOREIGN KEY (id_dueno) REFERENCES duenos(id_dueno)
);
""")

cursor.execute("""
CREATE TABLE IF NOT EXISTS citas (
    id_cita INT AUTO_INCREMENT PRIMARY KEY,
    fecha DATE NOT NULL,
    motivo VARCHAR(150) NOT NULL,
    diagnostico VARCHAR(255),
    costo DECIMAL(10,2) NOT NULL DEFAULT 0,
    id_mascota INT,
    FOREIGN KEY (id_mascota) REFERENCES mascotas(id_mascota)
);
""")

cursor.execute("""
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol ENUM('VETERINARIO', 'CLIENTE') NOT NULL,
    especialidad VARCHAR(100),
    id_dueno INT UNIQUE,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_dueno) REFERENCES duenos(id_dueno)
);
""")

# 3. Datos semilla (solo si la tabla duenos esta vacia)
cursor.execute("SELECT COUNT(*) FROM duenos;")
if cursor.fetchone()[0] == 0:
    cursor.execute(
        "INSERT INTO duenos (nombre, telefono, email) VALUES (%s, %s, %s);",
        ("Camilo Gonzalez", "3001234567", "camilo@example.com"),
    )
    id_dueno = cursor.lastrowid

    cursor.execute(
        "INSERT INTO mascotas (nombre, especie, raza, edad, id_dueno) VALUES (%s, %s, %s, %s, %s);",
        ("Toby", "Perro", "Labrador", 3, id_dueno),
    )
    id_mascota = cursor.lastrowid

    cursor.execute(
        "INSERT INTO citas (fecha, motivo, diagnostico, costo, id_mascota) VALUES (%s, %s, %s, %s, %s);",
        ("2026-01-15", "Control de vacunas", "Paciente sano", 85000, id_mascota),
    )
    print("Datos semilla insertados: 1 dueno, 1 mascota, 1 cita.")
else:
    cursor.execute("SELECT id_dueno FROM duenos ORDER BY id_dueno LIMIT 1;")
    id_dueno = cursor.fetchone()[0]
    print("La tabla duenos ya tiene datos, no se insertan semillas de negocio.")

# 4. Cuentas de acceso semilla (solo si la tabla usuarios esta vacia)
cursor.execute("SELECT COUNT(*) FROM usuarios;")
if cursor.fetchone()[0] == 0:
    cursor.execute(
        """INSERT INTO usuarios (nombre, email, password_hash, rol, especialidad, id_dueno)
           VALUES (%s, %s, %s, 'VETERINARIO', %s, NULL);""",
        (
            "Dra. Valentina Rios",
            "veterinario@vetcare.com",
            generate_password_hash("vetcare123"),
            "Medicina General",
        ),
    )
    cursor.execute(
        """INSERT INTO usuarios (nombre, email, password_hash, rol, especialidad, id_dueno)
           VALUES (%s, %s, %s, 'CLIENTE', NULL, %s);""",
        (
            "Camilo Gonzalez",
            "cliente@vetcare.com",
            generate_password_hash("vetcare123"),
            id_dueno,
        ),
    )
    print("Cuentas semilla creadas:")
    print("  Veterinario -> veterinario@vetcare.com / vetcare123")
    print("  Cliente     -> cliente@vetcare.com / vetcare123")
else:
    print("La tabla usuarios ya tiene datos, no se insertan cuentas semilla.")

conexion.commit()
cursor.close()
conexion.close()
print(f"Base de datos '{DB_NAME}' lista en {HOST}:{PORT}.")
