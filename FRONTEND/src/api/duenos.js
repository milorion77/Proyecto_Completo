import { API_BASE, encabezadosAuth, manejarRespuesta } from "./config";

const URL = `${API_BASE}/duenos/`;

export async function listarDuenos() {
  const respuesta = await fetch(URL, { headers: { ...encabezadosAuth() } });
  return manejarRespuesta(respuesta);
}

export async function crearDueno(dueno) {
  const respuesta = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...encabezadosAuth() },
    body: JSON.stringify(dueno),
  });
  return manejarRespuesta(respuesta);
}

export async function actualizarDueno(id, dueno) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...encabezadosAuth() },
    body: JSON.stringify(dueno),
  });
  return manejarRespuesta(respuesta);
}

export async function eliminarDueno(id) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "DELETE",
    headers: { ...encabezadosAuth() },
  });
  return manejarRespuesta(respuesta);
}
