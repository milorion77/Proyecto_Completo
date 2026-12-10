import { API_BASE, manejarRespuesta } from "./config";

const URL = `${API_BASE}/citas/`;

export async function listarCitas() {
  const respuesta = await fetch(URL);
  return manejarRespuesta(respuesta);
}

export async function crearCita(cita) {
  const respuesta = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cita),
  });
  return manejarRespuesta(respuesta);
}

export async function actualizarCita(id, cita) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cita),
  });
  return manejarRespuesta(respuesta);
}

export async function eliminarCita(id) {
  const respuesta = await fetch(`${URL}${id}`, { method: "DELETE" });
  return manejarRespuesta(respuesta);
}
