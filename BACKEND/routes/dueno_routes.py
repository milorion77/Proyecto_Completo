# routes/dueno_routes.py - recibe la peticion HTTP y la dirige al controller (solo veterinarios)
from flask import Blueprint, request
from controllers import dueno_controller
from utils.auth import requiere_token, requiere_rol

dueno_bp = Blueprint("duenos", __name__, url_prefix="/api/duenos")


@dueno_bp.route("/", methods=["GET"])
@requiere_token
@requiere_rol("VETERINARIO")
def listar():
    return dueno_controller.listar_duenos()


@dueno_bp.route("/<int:id_dueno>", methods=["GET"])
@requiere_token
@requiere_rol("VETERINARIO")
def obtener(id_dueno):
    return dueno_controller.obtener_dueno(id_dueno)


@dueno_bp.route("/", methods=["POST"])
@requiere_token
@requiere_rol("VETERINARIO")
def crear():
    return dueno_controller.crear_dueno(request.get_json())


@dueno_bp.route("/<int:id_dueno>", methods=["PUT"])
@requiere_token
@requiere_rol("VETERINARIO")
def actualizar(id_dueno):
    return dueno_controller.actualizar_dueno(id_dueno, request.get_json())


@dueno_bp.route("/<int:id_dueno>", methods=["DELETE"])
@requiere_token
@requiere_rol("VETERINARIO")
def eliminar(id_dueno):
    return dueno_controller.eliminar_dueno(id_dueno)
