# controllers/cita_controller.py - valida los datos, aplica reglas de negocio y alcance por rol
from flask import jsonify, g
from models import cita_model, mascota_model


def _es_cliente():
    return g.usuario.get("rol") == "CLIENTE"


def _mascota_es_propia(id_mascota):
    mascota = mascota_model.obtener(id_mascota)
    return mascota is not None and mascota["id_dueno"] == g.usuario.get("id_dueno")


def _cita_es_propia(cita):
    if cita is None:
        return False
    mascota = mascota_model.obtener(cita["id_mascota"])
    return mascota is not None and mascota["id_dueno"] == g.usuario.get("id_dueno")


def _validar_datos(datos):
    datos = datos or {}
    fecha = datos.get("fecha")
    motivo = datos.get("motivo")
    diagnostico = datos.get("diagnostico")
    costo = datos.get("costo", 0)
    id_mascota = datos.get("id_mascota")

    if not fecha:
        return None, ("El campo 'fecha' es obligatorio", 400)
    if not motivo:
        return None, ("El campo 'motivo' es obligatorio", 400)
    if costo is None or costo < 0:
        return None, ("El 'costo' no puede ser negativo", 400)
    if id_mascota is None:
        return None, ("El campo 'id_mascota' es obligatorio", 400)
    if mascota_model.obtener(id_mascota) is None:
        return None, ("La mascota indicada no existe", 400)
    if _es_cliente() and not _mascota_es_propia(id_mascota):
        return None, ("No tienes acceso a esa mascota", 403)

    return (fecha, motivo, diagnostico, costo, id_mascota), None


def listar_citas():
    if _es_cliente():
        return jsonify(cita_model.listar_por_dueno(g.usuario["id_dueno"])), 200
    return jsonify(cita_model.listar()), 200


def obtener_cita(id_cita):
    cita = cita_model.obtener(id_cita)
    if cita is None:
        return jsonify({"error": "Cita no encontrada"}), 404
    if _es_cliente() and not _cita_es_propia(cita):
        return jsonify({"error": "No tienes acceso a esta cita"}), 403
    return jsonify(cita), 200


def crear_cita(datos):
    valores, error = _validar_datos(datos)
    if error:
        mensaje, codigo_http = error
        return jsonify({"error": mensaje}), codigo_http

    fecha, motivo, diagnostico, costo, id_mascota = valores
    cita = cita_model.crear(fecha, motivo, diagnostico, costo, id_mascota)
    return jsonify(cita), 201


def actualizar_cita(id_cita, datos):
    actual = cita_model.obtener(id_cita)
    if actual is None:
        return jsonify({"error": "Cita no encontrada"}), 404
    if _es_cliente() and not _cita_es_propia(actual):
        return jsonify({"error": "No tienes acceso a esta cita"}), 403

    valores, error = _validar_datos(datos)
    if error:
        mensaje, codigo_http = error
        return jsonify({"error": mensaje}), codigo_http

    fecha, motivo, diagnostico, costo, id_mascota = valores
    cita_model.actualizar(id_cita, fecha, motivo, diagnostico, costo, id_mascota)
    return jsonify(cita_model.obtener(id_cita)), 200


def eliminar_cita(id_cita):
    actual = cita_model.obtener(id_cita)
    if actual is None:
        return jsonify({"error": "Cita no encontrada"}), 404
    if _es_cliente() and not _cita_es_propia(actual):
        return jsonify({"error": "No tienes acceso a esta cita"}), 403

    cita_model.eliminar(id_cita)
    return jsonify({"mensaje": "Cita eliminada"}), 200
