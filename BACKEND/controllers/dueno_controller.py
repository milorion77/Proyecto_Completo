# controllers/dueno_controller.py - valida los datos y aplica las reglas de negocio
from flask import jsonify
from models import dueno_model


def listar_duenos():
    return jsonify(dueno_model.listar()), 200


def obtener_dueno(id_dueno):
    dueno = dueno_model.obtener(id_dueno)
    if dueno is None:
        return jsonify({"error": "Dueno no encontrado"}), 404
    return jsonify(dueno), 200


def crear_dueno(datos):
    nombre = (datos or {}).get("nombre")
    if not nombre:
        return jsonify({"error": "El campo 'nombre' es obligatorio"}), 400

    telefono = datos.get("telefono")
    email = datos.get("email")
    dueno = dueno_model.crear(nombre, telefono, email)
    return jsonify(dueno), 201


def actualizar_dueno(id_dueno, datos):
    if dueno_model.obtener(id_dueno) is None:
        return jsonify({"error": "Dueno no encontrado"}), 404

    nombre = (datos or {}).get("nombre")
    if not nombre:
        return jsonify({"error": "El campo 'nombre' es obligatorio"}), 400

    telefono = datos.get("telefono")
    email = datos.get("email")
    dueno_model.actualizar(id_dueno, nombre, telefono, email)
    return jsonify(dueno_model.obtener(id_dueno)), 200


def eliminar_dueno(id_dueno):
    if dueno_model.obtener(id_dueno) is None:
        return jsonify({"error": "Dueno no encontrado"}), 404
    dueno_model.eliminar(id_dueno)
    return jsonify({"mensaje": "Dueno eliminado"}), 200
