import { API_BASE, manejarRespuesta } from "./config";

const URL = `${API_BASE}/duenos/`;

export async function listarDuenos() {
  const respuesta = await fetch(URL);
  return manejarRespuesta(respuesta);
}

export async function crearDueno(dueno) {
  const respuesta = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dueno),
  });
  return manejarRespuesta(respuesta);
}

export async function actualizarDueno(id, dueno) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dueno),
  });
  return manejarRespuesta(respuesta);
}

export async function eliminarDueno(id) {
  const respuesta = await fetch(`${URL}${id}`, { method: "DELETE" });
  return manejarRespuesta(respuesta);
}
