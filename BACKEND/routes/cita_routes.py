# routes/cita_routes.py - recibe la peticion HTTP y la dirige al controller
from flask import Blueprint, request
from controllers import cita_controller
from utils.auth import requiere_token

cita_bp = Blueprint("citas", __name__, url_prefix="/api/citas")


@cita_bp.route("/", methods=["GET"])
@requiere_token
def listar():
    return cita_controller.listar_citas()


@cita_bp.route("/<int:id_cita>", methods=["GET"])
@requiere_token
def obtener(id_cita):
    return cita_controller.obtener_cita(id_cita)


@cita_bp.route("/", methods=["POST"])
@requiere_token
def crear():
    return cita_controller.crear_cita(request.get_json())


@cita_bp.route("/<int:id_cita>", methods=["PUT"])
@requiere_token
def actualizar(id_cita):
    return cita_controller.actualizar_cita(id_cita, request.get_json())


@cita_bp.route("/<int:id_cita>", methods=["DELETE"])
@requiere_token
def eliminar(id_cita):
    return cita_controller.eliminar_cita(id_cita)
