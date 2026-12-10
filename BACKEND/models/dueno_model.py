# models/dueno_model.py - unica capa que habla con la tabla "duenos"
from db import get_connection


def listar():
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute("SELECT id_dueno, nombre, telefono, email FROM duenos ORDER BY id_dueno;")
    filas = cursor.fetchall()
    cursor.close()
    con.close()
    return filas


def obtener(id_dueno):
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        "SELECT id_dueno, nombre, telefono, email FROM duenos WHERE id_dueno = %s;",
        (id_dueno,),
    )
    fila = cursor.fetchone()
    cursor.close()
    con.close()
    return fila


def crear(nombre, telefono, email):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        "INSERT INTO duenos (nombre, telefono, email) VALUES (%s, %s, %s);",
        (nombre, telefono, email),
    )
    con.commit()
    nuevo_id = cursor.lastrowid
    cursor.close()
    con.close()
    return obtener(nuevo_id)


def actualizar(id_dueno, nombre, telefono, email):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        "UPDATE duenos SET nombre = %s, telefono = %s, email = %s WHERE id_dueno = %s;",
        (nombre, telefono, email, id_dueno),
    )
    con.commit()
    filas_afectadas = cursor.rowcount
    cursor.close()
    con.close()
    return filas_afectadas > 0


def eliminar(id_dueno):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute("DELETE FROM duenos WHERE id_dueno = %s;", (id_dueno,))
    con.commit()
    filas_afectadas = cursor.rowcount
    cursor.close()
    con.close()
    return filas_afectadas > 0
