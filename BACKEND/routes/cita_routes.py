# routes/cita_routes.py - recibe la peticion HTTP y la dirige al controller
from flask import Blueprint, request
from controllers import cita_controller

cita_bp = Blueprint("citas", __name__, url_prefix="/api/citas")


@cita_bp.route("/", methods=["GET"])
def listar():
    return cita_controller.listar_citas()


@cita_bp.route("/<int:id_cita>", methods=["GET"])
def obtener(id_cita):
    return cita_controller.obtener_cita(id_cita)


@cita_bp.route("/", methods=["POST"])
def crear():
    return cita_controller.crear_cita(request.get_json())


@cita_bp.route("/<int:id_cita>", methods=["PUT"])
def actualizar(id_cita):
    return cita_controller.actualizar_cita(id_cita, request.get_json())


@cita_bp.route("/<int:id_cita>", methods=["DELETE"])
def eliminar(id_cita):
    return cita_controller.eliminar_cita(id_cita)
