import { useEffect, useState } from "react";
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
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">Dueños</h1>

      {error && (
        <p className="bg-red-100 text-red-700 text-sm rounded-md px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <form
        onSubmit={manejarSubmit}
        className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white border border-gray-200 rounded-md p-4 mb-6"
      >
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={(e) => setForm({ ...form, telefono: e.target.value })}
        />
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white text-sm rounded-md px-3 py-2 hover:bg-blue-700"
        >
          {editandoId ? "Guardar cambios" : "Crear dueño"}
        </button>
      </form>

      <table className="w-full text-sm text-left border border-gray-200 rounded-md overflow-hidden">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-3 py-2">ID</th>
            <th className="px-3 py-2">Nombre</th>
            <th className="px-3 py-2">Teléfono</th>
            <th className="px-3 py-2">Email</th>
            <th className="px-3 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {duenos.map((dueno) => (
            <tr key={dueno.id_dueno} className="border-t border-gray-200">
              <td className="px-3 py-2">{dueno.id_dueno}</td>
              <td className="px-3 py-2">{dueno.nombre}</td>
              <td className="px-3 py-2">{dueno.telefono || "-"}</td>
              <td className="px-3 py-2">{dueno.email || "-"}</td>
              <td className="px-3 py-2 space-x-2">
                <button
                  className="text-blue-600 hover:underline"
                  onClick={() => editar(dueno)}
                >
                  Editar
                </button>
                <button
                  className="text-red-600 hover:underline"
                  onClick={() => borrar(dueno.id_dueno)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
          {duenos.length === 0 && (
            <tr>
              <td className="px-3 py-4 text-gray-500" colSpan={5}>
                No hay dueños registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
