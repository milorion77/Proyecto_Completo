# models/mascota_model.py - unica capa que habla con la tabla "mascotas"
from db import get_connection


def listar():
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        "SELECT id_mascota, nombre, especie, raza, edad, id_dueno FROM mascotas ORDER BY id_mascota;"
    )
    filas = cursor.fetchall()
    cursor.close()
    con.close()
    return filas


def listar_por_dueno(id_dueno):
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        """SELECT id_mascota, nombre, especie, raza, edad, id_dueno
           FROM mascotas WHERE id_dueno = %s ORDER BY id_mascota;""",
        (id_dueno,),
    )
    filas = cursor.fetchall()
    cursor.close()
    con.close()
    return filas


def obtener(id_mascota):
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        "SELECT id_mascota, nombre, especie, raza, edad, id_dueno FROM mascotas WHERE id_mascota = %s;",
        (id_mascota,),
    )
    fila = cursor.fetchone()
    cursor.close()
    con.close()
    return fila


def crear(nombre, especie, raza, edad, id_dueno):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        """INSERT INTO mascotas (nombre, especie, raza, edad, id_dueno)
           VALUES (%s, %s, %s, %s, %s);""",
        (nombre, especie, raza, edad, id_dueno),
    )
    con.commit()
    nuevo_id = cursor.lastrowid
    cursor.close()
    con.close()
    return obtener(nuevo_id)


def actualizar(id_mascota, nombre, especie, raza, edad, id_dueno):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        """UPDATE mascotas SET nombre = %s, especie = %s, raza = %s, edad = %s, id_dueno = %s
           WHERE id_mascota = %s;""",
        (nombre, especie, raza, edad, id_dueno, id_mascota),
    )
    con.commit()
    filas_afectadas = cursor.rowcount
    cursor.close()
    con.close()
    return filas_afectadas > 0


def eliminar(id_mascota):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute("DELETE FROM mascotas WHERE id_mascota = %s;", (id_mascota,))
    con.commit()
    filas_afectadas = cursor.rowcount
    cursor.close()
    con.close()
    return filas_afectadas > 0
