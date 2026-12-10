# routes/dueno_routes.py - recibe la peticion HTTP y la dirige al controller
from flask import Blueprint, request
from controllers import dueno_controller

dueno_bp = Blueprint("duenos", __name__, url_prefix="/api/duenos")


@dueno_bp.route("/", methods=["GET"])
def listar():
    return dueno_controller.listar_duenos()


@dueno_bp.route("/<int:id_dueno>", methods=["GET"])
def obtener(id_dueno):
    return dueno_controller.obtener_dueno(id_dueno)


@dueno_bp.route("/", methods=["POST"])
def crear():
    return dueno_controller.crear_dueno(request.get_json())


@dueno_bp.route("/<int:id_dueno>", methods=["PUT"])
def actualizar(id_dueno):
    return dueno_controller.actualizar_dueno(id_dueno, request.get_json())


@dueno_bp.route("/<int:id_dueno>", methods=["DELETE"])
def eliminar(id_dueno):
    return dueno_controller.eliminar_dueno(id_dueno)
