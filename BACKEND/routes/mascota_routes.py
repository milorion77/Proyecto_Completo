# routes/mascota_routes.py - recibe la peticion HTTP y la dirige al controller
from flask import Blueprint, request
from controllers import mascota_controller
from utils.auth import requiere_token

mascota_bp = Blueprint("mascotas", __name__, url_prefix="/api/mascotas")


@mascota_bp.route("/", methods=["GET"])
@requiere_token
def listar():
    return mascota_controller.listar_mascotas()


@mascota_bp.route("/<int:id_mascota>", methods=["GET"])
@requiere_token
def obtener(id_mascota):
    return mascota_controller.obtener_mascota(id_mascota)


@mascota_bp.route("/", methods=["POST"])
@requiere_token
def crear():
    return mascota_controller.crear_mascota(request.get_json())


@mascota_bp.route("/<int:id_mascota>", methods=["PUT"])
@requiere_token
def actualizar(id_mascota):
    return mascota_controller.actualizar_mascota(id_mascota, request.get_json())


@mascota_bp.route("/<int:id_mascota>", methods=["DELETE"])
@requiere_token
def eliminar(id_mascota):
    return mascota_controller.eliminar_mascota(id_mascota)
