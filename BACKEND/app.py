# app.py - punto de entrada: arranca Flask y registra las rutas
from flask import Flask, jsonify
from flask_cors import CORS

from routes.dueno_routes import dueno_bp
from routes.mascota_routes import mascota_bp
from routes.cita_routes import cita_bp
from routes.auth_routes import auth_bp

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

app.register_blueprint(auth_bp)
app.register_blueprint(dueno_bp)
app.register_blueprint(mascota_bp)
app.register_blueprint(cita_bp)


@app.route("/")
def index():
    return jsonify({"mensaje": "VetCare API", "estado": "corriendo"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
