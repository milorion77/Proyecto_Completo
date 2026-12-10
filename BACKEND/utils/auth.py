# utils/auth.py - generacion y verificacion de JWT, decoradores de proteccion
import os
from datetime import datetime, timedelta, timezone
from functools import wraps

import jwt
from flask import request, jsonify, g

JWT_SECRET = os.getenv("JWT_SECRET", "vetcare-dev-secret")
JWT_ALGORITMO = "HS256"
JWT_HORAS_EXPIRACION = 24


def generar_token(id_usuario, rol, id_dueno=None):
    payload = {
        "id_usuario": id_usuario,
        "rol": rol,
        "id_dueno": id_dueno,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_HORAS_EXPIRACION),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITMO)


def _decodificar(token):
    return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITMO])


def requiere_token(f):
    @wraps(f)
    def envoltura(*args, **kwargs):
        encabezado = request.headers.get("Authorization", "")
        if not encabezado.startswith("Bearer "):
            return jsonify({"error": "Falta el token de autenticacion"}), 401

        token = encabezado.split(" ", 1)[1]
        try:
            payload = _decodificar(token)
        except jwt.ExpiredSignatureError:
            return jsonify({"error": "El token expiro, inicia sesion de nuevo"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"error": "Token invalido"}), 401

        g.usuario = payload
        return f(*args, **kwargs)

    return envoltura


def requiere_rol(*roles_permitidos):
    def decorador(f):
        @wraps(f)
        def envoltura(*args, **kwargs):
            if g.usuario.get("rol") not in roles_permitidos:
                return jsonify({"error": "No tienes permiso para esta accion"}), 403
            return f(*args, **kwargs)

        return envoltura

    return decorador
