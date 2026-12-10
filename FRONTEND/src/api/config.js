export const API_BASE = "http://localhost:5000/api";

export function obtenerToken() {
  return localStorage.getItem("vetcare_token");
}

export function encabezadosAuth() {
  const token = obtenerToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function manejarRespuesta(respuesta) {
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    const mensaje = datos && datos.error ? datos.error : "Error en la peticion";
    throw new Error(mensaje);
  }
  return datos;
}
