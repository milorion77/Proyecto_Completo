# routes/auth_routes.py - registro, login y perfil
from flask import Blueprint, request
from controllers import auth_controller
from utils.auth import requiere_token

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.route("/registro/veterinario", methods=["POST"])
def registro_veterinario():
    return auth_controller.registrar_veterinario(request.get_json())


@auth_bp.route("/registro/cliente", methods=["POST"])
def registro_cliente():
    return auth_controller.registrar_cliente(request.get_json())


@auth_bp.route("/login", methods=["POST"])
def login():
    return auth_controller.iniciar_sesion(request.get_json())


@auth_bp.route("/perfil", methods=["GET"])
@requiere_token
def perfil():
    return auth_controller.obtener_perfil()


@auth_bp.route("/perfil", methods=["PUT"])
@requiere_token
def actualizar_perfil():
    return auth_controller.actualizar_perfil(request.get_json())
