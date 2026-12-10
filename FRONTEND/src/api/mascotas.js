import { API_BASE, encabezadosAuth, manejarRespuesta } from "./config";

const URL = `${API_BASE}/mascotas/`;

export async function listarMascotas() {
  const respuesta = await fetch(URL, { headers: { ...encabezadosAuth() } });
  return manejarRespuesta(respuesta);
}

export async function crearMascota(mascota) {
  const respuesta = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...encabezadosAuth() },
    body: JSON.stringify(mascota),
  });
  return manejarRespuesta(respuesta);
}

export async function actualizarMascota(id, mascota) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...encabezadosAuth() },
    body: JSON.stringify(mascota),
  });
  return manejarRespuesta(respuesta);
}

export async function eliminarMascota(id) {
  const respuesta = await fetch(`${URL}${id}`, {
    method: "DELETE",
    headers: { ...encabezadosAuth() },
  });
  return manejarRespuesta(respuesta);
}
