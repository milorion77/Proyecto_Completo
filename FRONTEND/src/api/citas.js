import { API_BASE, encabezadosAuth, manejarRespuesta } from "./config";

const URL = `${API_BASE}/citas/`;

export async function listarCitas() {
  const respuesta = await fetch(URL, { headers: { ...encabezadosAuth() } });
  return manejarRespuesta(respuesta);
}

export async function crearCita(cita) {
  const respuesta = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...encabezadosAuth() },
    body: JSON.stringify(cita),
  });
  return manejarRespuesta(respuesta);
}

export async function actualizarCita(id, cita) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...encabezadosAuth() },
    body: JSON.stringify(cita),
  });
  return manejarRespuesta(respuesta);
}

export async function eliminarCita(id) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "DELETE",
    headers: { ...encabezadosAuth() },
  });
  return manejarRespuesta(respuesta);
}
