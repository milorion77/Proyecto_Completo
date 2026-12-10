import { useEffect, useState } from "react";
import { listarDuenos } from "../api/duenos";
import {
  listarMascotas,
  crearMascota,
  actualizarMascota,
  eliminarMascota,
} from "../api/mascotas";

const FORM_VACIO = { nombre: "", especie: "", raza: "", edad: "", id_dueno: "" };

export default function Mascotas() {
  const [mascotas, setMascotas] = useState([]);
  const [duenos, setDuenos] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");

  async function cargar() {
    try {
      const [listaMascotas, listaDuenos] = await Promise.all([
        listarMascotas(),
        listarDuenos(),
      ]);
      setMascotas(listaMascotas);
      setDuenos(listaDuenos);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  function nombreDeDueno(id) {
    const dueno = duenos.find((d) => d.id_dueno === id);
    return dueno ? dueno.nombre : `#${id}`;
  }

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setError("");
    const datos = {
      nombre: form.nombre,
      especie: form.especie,
      raza: form.raza || null,
      edad: form.edad === "" ? null : parseInt(form.edad, 10),
      id_dueno: parseInt(form.id_dueno, 10),
    };
    try {
      if (editandoId) {
        await actualizarMascota(editandoId, datos);
      } else {
        await crearMascota(datos);
      }
      setForm(FORM_VACIO);
      setEditandoId(null);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  function editar(mascota) {
    setEditandoId(mascota.id_mascota);
    setForm({
      nombre: mascota.nombre,
      especie: mascota.especie,
      raza: mascota.raza || "",
      edad: mascota.edad != null ? String(mascota.edad) : "",
      id_dueno: String(mascota.id_dueno),
    });
  }

  async function borrar(id) {
    setError("");
    try {
      await eliminarMascota(id);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">Mascotas</h1>

      {error && (
        <p className="bg-red-100 text-red-700 text-sm rounded-md px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <form
        onSubmit={manejarSubmit}
        className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3 bg-white border border-gray-200 rounded-md p-4 mb-6"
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
          placeholder="Especie"
          value={form.especie}
          onChange={(e) => setForm({ ...form, especie: e.target.value })}
          required
        />
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Raza"
          value={form.raza}
          onChange={(e) => setForm({ ...form, raza: e.target.value })}
        />
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Edad"
          type="number"
          value={form.edad}
          onChange={(e) => setForm({ ...form, edad: e.target.value })}
        />
        <select
          className="border rounded-md px-3 py-2 text-sm"
          value={form.id_dueno}
          onChange={(e) => setForm({ ...form, id_dueno: e.target.value })}
          required
        >
          <option value="">Dueño...</option>
          {duenos.map((dueno) => (
            <option key={dueno.id_dueno} value={dueno.id_dueno}>
              {dueno.nombre}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white text-sm rounded-md px-3 py-2 hover:bg-blue-700"
        >
          {editandoId ? "Guardar cambios" : "Crear mascota"}
        </button>
      </form>

      <table className="w-full text-sm text-left border border-gray-200 rounded-md overflow-hidden">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-3 py-2">ID</th>
            <th className="px-3 py-2">Nombre</th>
            <th className="px-3 py-2">Especie</th>
            <th className="px-3 py-2">Raza</th>
            <th className="px-3 py-2">Edad</th>
            <th className="px-3 py-2">Dueño</th>
            <th className="px-3 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {mascotas.map((mascota) => (
            <tr key={mascota.id_mascota} className="border-t border-gray-200">
              <td className="px-3 py-2">{mascota.id_mascota}</td>
              <td className="px-3 py-2">{mascota.nombre}</td>
              <td className="px-3 py-2">{mascota.especie}</td>
              <td className="px-3 py-2">{mascota.raza || "-"}</td>
              <td className="px-3 py-2">{mascota.edad ?? "-"}</td>
              <td className="px-3 py-2">{nombreDeDueno(mascota.id_dueno)}</td>
              <td className="px-3 py-2 space-x-2">
                <button
                  className="text-blue-600 hover:underline"
                  onClick={() => editar(mascota)}
                >
                  Editar
                </button>
                <button
                  className="text-red-600 hover:underline"
                  onClick={() => borrar(mascota.id_mascota)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
          {mascotas.length === 0 && (
            <tr>
              <td className="px-3 py-4 text-gray-500" colSpan={7}>
                No hay mascotas registradas.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
