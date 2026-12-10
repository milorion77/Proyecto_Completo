import { API_BASE, encabezadosAuth, manejarRespuesta } from "./config";

const URL = `${API_BASE}/auth`;

export async function registrarVeterinario(datos) {
  const respuesta = await fetch(`${URL}/registro/veterinario`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return manejarRespuesta(respuesta);
}

export async function registrarCliente(datos) {
  const respuesta = await fetch(`${URL}/registro/cliente`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return manejarRespuesta(respuesta);
}

export async function iniciarSesion(email, password) {
  const respuesta = await fetch(`${URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return manejarRespuesta(respuesta);
}

export async function obtenerPerfil() {
  const respuesta = await fetch(`${URL}/perfil`, {
    headers: { ...encabezadosAuth() },
  });
  return manejarRespuesta(respuesta);
}

export async function actualizarPerfil(datos) {
  const respuesta = await fetch(`${URL}/perfil`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...encabezadosAuth() },
    body: JSON.stringify(datos),
  });
  return manejarRespuesta(respuesta);
}
