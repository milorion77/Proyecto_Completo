# controllers/mascota_controller.py - valida los datos, aplica reglas de negocio y alcance por rol
from flask import jsonify, g
from models import mascota_model, dueno_model


def _es_cliente():
    return g.usuario.get("rol") == "CLIENTE"


def _es_propia(mascota):
    return mascota is not None and mascota["id_dueno"] == g.usuario.get("id_dueno")


def listar_mascotas():
    if _es_cliente():
        return jsonify(mascota_model.listar_por_dueno(g.usuario["id_dueno"])), 200
    return jsonify(mascota_model.listar()), 200


def obtener_mascota(id_mascota):
    mascota = mascota_model.obtener(id_mascota)
    if mascota is None:
        return jsonify({"error": "Mascota no encontrada"}), 404
    if _es_cliente() and not _es_propia(mascota):
        return jsonify({"error": "No tienes acceso a esta mascota"}), 403
    return jsonify(mascota), 200


def _validar_datos(datos):
    datos = datos or {}
    nombre = datos.get("nombre")
    especie = datos.get("especie")
    raza = datos.get("raza")
    edad = datos.get("edad")
    id_dueno = g.usuario["id_dueno"] if _es_cliente() else datos.get("id_dueno")

    if not nombre:
        return None, ("El campo 'nombre' es obligatorio", 400)
    if not especie:
        return None, ("El campo 'especie' es obligatorio", 400)
    if edad is not None and edad < 0:
        return None, ("La 'edad' no puede ser negativa", 400)
    if id_dueno is None:
        return None, ("El campo 'id_dueno' es obligatorio", 400)
    if dueno_model.obtener(id_dueno) is None:
        return None, ("El dueno indicado no existe", 400)

    return (nombre, especie, raza, edad, id_dueno), None


def crear_mascota(datos):
    valores, error = _validar_datos(datos)
    if error:
        mensaje, codigo_http = error
        return jsonify({"error": mensaje}), codigo_http

    nombre, especie, raza, edad, id_dueno = valores
    mascota = mascota_model.crear(nombre, especie, raza, edad, id_dueno)
    return jsonify(mascota), 201


def actualizar_mascota(id_mascota, datos):
    actual = mascota_model.obtener(id_mascota)
    if actual is None:
        return jsonify({"error": "Mascota no encontrada"}), 404
    if _es_cliente() and not _es_propia(actual):
        return jsonify({"error": "No tienes acceso a esta mascota"}), 403

    valores, error = _validar_datos(datos)
    if error:
        mensaje, codigo_http = error
        return jsonify({"error": mensaje}), codigo_http

    nombre, especie, raza, edad, id_dueno = valores
    mascota_model.actualizar(id_mascota, nombre, especie, raza, edad, id_dueno)
    return jsonify(mascota_model.obtener(id_mascota)), 200


def eliminar_mascota(id_mascota):
    actual = mascota_model.obtener(id_mascota)
    if actual is None:
        return jsonify({"error": "Mascota no encontrada"}), 404
    if _es_cliente() and not _es_propia(actual):
        return jsonify({"error": "No tienes acceso a esta mascota"}), 403

    mascota_model.eliminar(id_mascota)
    return jsonify({"mensaje": "Mascota eliminada"}), 200
