import { useState } from "react";
import { UserCircle, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Perfil() {
  const { usuario, actualizarPerfil } = useAuth();
  const [nombre, setNombre] = useState(usuario?.nombre || "");
  const [especialidad, setEspecialidad] = useState(usuario?.especialidad || "");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setError("");
    setMensaje("");
    try {
      await actualizarPerfil({ nombre, especialidad: especialidad || null });
      setMensaje("Perfil actualizado correctamente.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-brand-50 text-brand-600 p-3 rounded-xl">
          <UserCircle size={22} />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">Mi perfil</h1>
          <p className="text-sm text-gray-500">
            {usuario?.rol === "VETERINARIO" ? "Cuenta de veterinario" : "Cuenta de cliente"}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-soft p-6">
        {mensaje && (
          <p className="bg-brand-50 text-brand-700 text-sm rounded-lg px-3 py-2 mb-4">
            {mensaje}
          </p>
        )}
        {error && (
          <p className="bg-red-50 text-red-700 text-sm rounded-lg px-3 py-2 mb-4">{error}</p>
        )}

        <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Email
            </label>
            <input
              className="mt-1 w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2.5 text-sm text-gray-500"
              value={usuario?.email || ""}
              disabled
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Nombre
            </label>
            <input
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          {usuario?.rol === "VETERINARIO" && (
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Especialidad
              </label>
              <input
                className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                value={especialidad}
                onChange={(e) => setEspecialidad(e.target.value)}
                placeholder="Ej. Medicina General"
              />
            </div>
          )}

          <button
            type="submit"
            className="self-start flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm rounded-lg px-4 py-2.5 transition-colors mt-2"
          >
            <Save size={16} /> Guardar cambios
          </button>
        </form>
      </div>
    </div>
  );
}
