import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PawPrint, Stethoscope, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const FORM_VACIO = { nombre: "", email: "", password: "", telefono: "", especialidad: "" };

export default function Registro() {
  const { registrarComoVeterinario, registrarComoCliente, cargando } = useAuth();
  const navegar = useNavigate();
  const [rol, setRol] = useState("CLIENTE");
  const [form, setForm] = useState(FORM_VACIO);
  const [error, setError] = useState("");

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setError("");
    try {
      if (rol === "VETERINARIO") {
        await registrarComoVeterinario({
          nombre: form.nombre,
          email: form.email,
          password: form.password,
          especialidad: form.especialidad || null,
        });
      } else {
        await registrarComoCliente({
          nombre: form.nombre,
          email: form.email,
          password: form.password,
          telefono: form.telefono || null,
        });
      }
      navegar("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-brand-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-brand-500 text-white p-2.5 rounded-xl">
            <PawPrint size={22} strokeWidth={2.4} />
          </div>
          <span className="text-white text-xl font-extrabold tracking-tight">VetCare</span>
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-8">
          <h1 className="text-2xl font-extrabold text-brand-900 mb-1">Crea tu cuenta</h1>
          <p className="text-sm text-gray-500 mb-5">Elige el tipo de cuenta que necesitas.</p>

          <div className="grid grid-cols-2 gap-2 mb-6">
            <button
              type="button"
              onClick={() => setRol("CLIENTE")}
              className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold border transition-colors ${
                rol === "CLIENTE"
                  ? "bg-brand-600 border-brand-600 text-white"
                  : "border-gray-200 text-gray-600 hover:border-brand-300"
              }`}
            >
              <User size={16} /> Cliente
            </button>
            <button
              type="button"
              onClick={() => setRol("VETERINARIO")}
              className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold border transition-colors ${
                rol === "VETERINARIO"
                  ? "bg-sunset-500 border-sunset-500 text-white"
                  : "border-gray-200 text-gray-600 hover:border-sunset-300"
              }`}
            >
              <Stethoscope size={16} /> Veterinario
            </button>
          </div>

          {error && (
            <p className="bg-red-50 text-red-700 text-sm rounded-lg px-3 py-2 mb-4">{error}</p>
          )}

          <form onSubmit={manejarSubmit} className="flex flex-col gap-3.5">
            <input
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              placeholder="Nombre completo"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
            <input
              type="email"
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="password"
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              placeholder="Contraseña (mín. 6 caracteres)"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              minLength={6}
              required
            />
            {rol === "CLIENTE" ? (
              <input
                className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                placeholder="Teléfono (opcional)"
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              />
            ) : (
              <input
                className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                placeholder="Especialidad (opcional)"
                value={form.especialidad}
                onChange={(e) => setForm({ ...form, especialidad: e.target.value })}
              />
            )}

            <button
              type="submit"
              disabled={cargando}
              className="mt-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold text-sm rounded-lg px-4 py-2.5 transition-colors"
            >
              {cargando ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-brand-600 font-semibold hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
