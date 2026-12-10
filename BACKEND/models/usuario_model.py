# models/usuario_model.py - unica capa que habla con la tabla "usuarios" (autenticacion)
from db import get_connection


def obtener_por_email(email):
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        """SELECT id_usuario, nombre, email, password_hash, rol, especialidad, id_dueno
           FROM usuarios WHERE email = %s;""",
        (email,),
    )
    fila = cursor.fetchone()
    cursor.close()
    con.close()
    return fila


def obtener(id_usuario):
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        """SELECT id_usuario, nombre, email, rol, especialidad, id_dueno
           FROM usuarios WHERE id_usuario = %s;""",
        (id_usuario,),
    )
    fila = cursor.fetchone()
    cursor.close()
    con.close()
    return fila


def crear(nombre, email, password_hash, rol, especialidad=None, id_dueno=None):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        """INSERT INTO usuarios (nombre, email, password_hash, rol, especialidad, id_dueno)
           VALUES (%s, %s, %s, %s, %s, %s);""",
        (nombre, email, password_hash, rol, especialidad, id_dueno),
    )
    con.commit()
    nuevo_id = cursor.lastrowid
    cursor.close()
    con.close()
    return obtener(nuevo_id)


def actualizar_perfil(id_usuario, nombre, especialidad):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        "UPDATE usuarios SET nombre = %s, especialidad = %s WHERE id_usuario = %s;",
        (nombre, especialidad, id_usuario),
    )
    con.commit()
    cursor.close()
    con.close()
    return obtener(id_usuario)
