# models/cita_model.py - unica capa que habla con la tabla "citas"
from db import get_connection


def _serializar(fila):
    if fila is None:
        return None
    if fila.get("costo") is not None:
        fila["costo"] = float(fila["costo"])
    if fila.get("fecha") is not None:
        fila["fecha"] = fila["fecha"].isoformat()
    return fila


def listar():
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        """SELECT id_cita, fecha, motivo, diagnostico, costo, id_mascota
           FROM citas ORDER BY id_cita;"""
    )
    filas = cursor.fetchall()
    cursor.close()
    con.close()
    return [_serializar(fila) for fila in filas]


def listar_por_dueno(id_dueno):
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        """SELECT c.id_cita, c.fecha, c.motivo, c.diagnostico, c.costo, c.id_mascota
           FROM citas c
           JOIN mascotas m ON m.id_mascota = c.id_mascota
           WHERE m.id_dueno = %s
           ORDER BY c.id_cita;""",
        (id_dueno,),
    )
    filas = cursor.fetchall()
    cursor.close()
    con.close()
    return [_serializar(fila) for fila in filas]


def obtener(id_cita):
    con = get_connection()
    cursor = con.cursor(dictionary=True)
    cursor.execute(
        """SELECT id_cita, fecha, motivo, diagnostico, costo, id_mascota
           FROM citas WHERE id_cita = %s;""",
        (id_cita,),
    )
    fila = cursor.fetchone()
    cursor.close()
    con.close()
    return _serializar(fila)


def crear(fecha, motivo, diagnostico, costo, id_mascota):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        """INSERT INTO citas (fecha, motivo, diagnostico, costo, id_mascota)
           VALUES (%s, %s, %s, %s, %s);""",
        (fecha, motivo, diagnostico, costo, id_mascota),
    )
    con.commit()
    nuevo_id = cursor.lastrowid
    cursor.close()
    con.close()
    return obtener(nuevo_id)


def actualizar(id_cita, fecha, motivo, diagnostico, costo, id_mascota):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute(
        """UPDATE citas SET fecha = %s, motivo = %s, diagnostico = %s, costo = %s, id_mascota = %s
           WHERE id_cita = %s;""",
        (fecha, motivo, diagnostico, costo, id_mascota, id_cita),
    )
    con.commit()
    filas_afectadas = cursor.rowcount
    cursor.close()
    con.close()
    return filas_afectadas > 0


def eliminar(id_cita):
    con = get_connection()
    cursor = con.cursor()
    cursor.execute("DELETE FROM citas WHERE id_cita = %s;", (id_cita,))
    con.commit()
    filas_afectadas = cursor.rowcount
    cursor.close()
    con.close()
    return filas_afectadas > 0
