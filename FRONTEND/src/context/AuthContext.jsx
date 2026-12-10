import { createContext, useContext, useState } from "react";
import {
  iniciarSesion,
  registrarVeterinario,
  registrarCliente,
  actualizarPerfil as actualizarPerfilApi,
} from "../api/auth";

const AuthContext = createContext(null);

function leerUsuarioGuardado() {
  try {
    const crudo = localStorage.getItem("vetcare_usuario");
    return crudo ? JSON.parse(crudo) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerUsuarioGuardado);
  const [cargando, setCargando] = useState(false);

  function guardarSesion(token, usuarioNuevo) {
    localStorage.setItem("vetcare_token", token);
    localStorage.setItem("vetcare_usuario", JSON.stringify(usuarioNuevo));
    setUsuario(usuarioNuevo);
  }

  async function login(email, password) {
    setCargando(true);
    try {
      const { token, usuario: usuarioNuevo } = await iniciarSesion(email, password);
      guardarSesion(token, usuarioNuevo);
    } finally {
      setCargando(false);
    }
  }

  async function registrarComoVeterinario(datos) {
    setCargando(true);
    try {
      const { token, usuario: usuarioNuevo } = await registrarVeterinario(datos);
      guardarSesion(token, usuarioNuevo);
    } finally {
      setCargando(false);
    }
  }

  async function registrarComoCliente(datos) {
    setCargando(true);
    try {
      const { token, usuario: usuarioNuevo } = await registrarCliente(datos);
      guardarSesion(token, usuarioNuevo);
    } finally {
      setCargando(false);
    }
  }

  async function actualizarPerfil(datos) {
    const usuarioActualizado = await actualizarPerfilApi(datos);
    localStorage.setItem("vetcare_usuario", JSON.stringify(usuarioActualizado));
    setUsuario(usuarioActualizado);
    return usuarioActualizado;
  }

  function logout() {
    localStorage.removeItem("vetcare_token");
    localStorage.removeItem("vetcare_usuario");
    setUsuario(null);
  }

  const valor = {
    usuario,
    cargando,
    estaAutenticado: Boolean(usuario),
    esVeterinario: usuario?.rol === "VETERINARIO",
    esCliente: usuario?.rol === "CLIENTE",
    login,
    registrarComoVeterinario,
    registrarComoCliente,
    actualizarPerfil,
    logout,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
