import { useEffect, useState } from "react";
import { Users, Plus, Pencil, Trash2 } from "lucide-react";
import {
  listarDuenos,
  crearDueno,
  actualizarDueno,
  eliminarDueno,
} from "../api/duenos";

const FORM_VACIO = { nombre: "", telefono: "", email: "" };

export default function Duenos() {
  const [duenos, setDuenos] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");

  async function cargar() {
    try {
      setDuenos(await listarDuenos());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setError("");
    try {
      if (editandoId) {
        await actualizarDueno(editandoId, form);
      } else {
        await crearDueno(form);
      }
      setForm(FORM_VACIO);
      setEditandoId(null);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  function editar(dueno) {
    setEditandoId(dueno.id_dueno);
    setForm({
      nombre: dueno.nombre,
      telefono: dueno.telefono || "",
      email: dueno.email || "",
    });
  }

  function cancelar() {
    setEditandoId(null);
    setForm(FORM_VACIO);
  }

  async function borrar(id) {
    setError("");
    try {
      await eliminarDueno(id);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-brand-50 text-brand-600 p-3 rounded-xl">
          <Users size={22} />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">Dueños</h1>
          <p className="text-sm text-gray-500">Clientes de la clínica y sus datos de contacto.</p>
        </div>
      </div>

      {error && (
        <p className="bg-red-50 text-red-700 text-sm rounded-lg px-3 py-2 mb-4">{error}</p>
      )}

      <form
        onSubmit={manejarSubmit}
        className="bg-white rounded-xl shadow-soft p-5 mb-6 grid grid-cols-1 sm:grid-cols-4 gap-3"
      >
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={(e) => setForm({ ...form, telefono: e.target.value })}
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 flex items-center justify-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm rounded-lg px-3 py-2.5 transition-colors"
          >
            <Plus size={16} /> {editandoId ? "Guardar" : "Crear"}
          </button>
          {editandoId && (
            <button
              type="button"
              onClick={cancelar}
              className="text-sm text-gray-500 px-2 hover:text-gray-700"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-xl shadow-soft overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
            <tr>
              <th className="px-5 py-3 font-semibold">Nombre</th>
              <th className="px-5 py-3 font-semibold">Teléfono</th>
              <th className="px-5 py-3 font-semibold">Email</th>
              <th className="px-5 py-3 font-semibold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {duenos.map((dueno) => (
              <tr key={dueno.id_dueno} className="hover:bg-gray-50">
                <td className="px-5 py-3 font-medium text-gray-800">{dueno.nombre}</td>
                <td className="px-5 py-3 text-gray-600">{dueno.telefono || "—"}</td>
                <td className="px-5 py-3 text-gray-600">{dueno.email || "—"}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => editar(dueno)}
                      className="text-gray-400 hover:text-brand-600"
                      title="Editar"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => borrar(dueno.id_dueno)}
                      className="text-gray-400 hover:text-red-600"
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {duenos.length === 0 && (
              <tr>
                <td className="px-5 py-8 text-center text-gray-400" colSpan={4}>
                  No hay dueños registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
