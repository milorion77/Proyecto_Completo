# controllers/auth_controller.py - registro, login y perfil de usuarios (veterinario o cliente)
from flask import jsonify, g
from werkzeug.security import generate_password_hash, check_password_hash

from models import usuario_model, dueno_model
from utils.auth import generar_token


def _usuario_publico(usuario):
    return {
        "id_usuario": usuario["id_usuario"],
        "nombre": usuario["nombre"],
        "email": usuario.get("email"),
        "rol": usuario["rol"],
        "especialidad": usuario.get("especialidad"),
        "id_dueno": usuario.get("id_dueno"),
    }


def registrar_veterinario(datos):
    datos = datos or {}
    nombre = datos.get("nombre")
    email = datos.get("email")
    password = datos.get("password")
    especialidad = datos.get("especialidad")

    if not nombre or not email or not password:
        return jsonify({"error": "nombre, email y password son obligatorios"}), 400
    if len(password) < 6:
        return jsonify({"error": "La contrasena debe tener al menos 6 caracteres"}), 400
    if usuario_model.obtener_por_email(email) is not None:
        return jsonify({"error": "Ese email ya esta registrado"}), 400

    password_hash = generate_password_hash(password)
    usuario = usuario_model.crear(nombre, email, password_hash, "VETERINARIO", especialidad, None)
    token = generar_token(usuario["id_usuario"], "VETERINARIO", None)
    return jsonify({"token": token, "usuario": _usuario_publico(usuario)}), 201


def registrar_cliente(datos):
    datos = datos or {}
    nombre = datos.get("nombre")
    email = datos.get("email")
    password = datos.get("password")
    telefono = datos.get("telefono")

    if not nombre or not email or not password:
        return jsonify({"error": "nombre, email y password son obligatorios"}), 400
    if len(password) < 6:
        return jsonify({"error": "La contrasena debe tener al menos 6 caracteres"}), 400
    if usuario_model.obtener_por_email(email) is not None:
        return jsonify({"error": "Ese email ya esta registrado"}), 400

    dueno = dueno_model.crear(nombre, telefono, email)
    password_hash = generate_password_hash(password)
    usuario = usuario_model.crear(
        nombre, email, password_hash, "CLIENTE", None, dueno["id_dueno"]
    )
    token = generar_token(usuario["id_usuario"], "CLIENTE", dueno["id_dueno"])
    return jsonify({"token": token, "usuario": _usuario_publico(usuario)}), 201


def iniciar_sesion(datos):
    datos = datos or {}
    email = datos.get("email")
    password = datos.get("password")

    if not email or not password:
        return jsonify({"error": "email y password son obligatorios"}), 400

    usuario = usuario_model.obtener_por_email(email)
    if usuario is None or not check_password_hash(usuario["password_hash"], password):
        return jsonify({"error": "Credenciales invalidas"}), 401

    token = generar_token(usuario["id_usuario"], usuario["rol"], usuario.get("id_dueno"))
    return jsonify({"token": token, "usuario": _usuario_publico(usuario)}), 200


def obtener_perfil():
    usuario = usuario_model.obtener(g.usuario["id_usuario"])
    if usuario is None:
        return jsonify({"error": "Usuario no encontrado"}), 404
    return jsonify(_usuario_publico(usuario)), 200


def actualizar_perfil(datos):
    datos = datos or {}
    nombre = datos.get("nombre")
    if not nombre:
        return jsonify({"error": "El campo 'nombre' es obligatorio"}), 400

    especialidad = datos.get("especialidad")
    usuario = usuario_model.actualizar_perfil(g.usuario["id_usuario"], nombre, especialidad)

    # si es cliente, el nombre tambien se refleja en su registro de dueno
    if usuario["rol"] == "CLIENTE" and usuario.get("id_dueno"):
        dueno = dueno_model.obtener(usuario["id_dueno"])
        if dueno:
            dueno_model.actualizar(usuario["id_dueno"], nombre, dueno["telefono"], dueno["email"])

    return jsonify(_usuario_publico(usuario)), 200
