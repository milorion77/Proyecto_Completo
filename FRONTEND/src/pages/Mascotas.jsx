import { useEffect, useState } from "react";
import { Cat, Plus, Pencil, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { listarDuenos } from "../api/duenos";
import {
  listarMascotas,
  crearMascota,
  actualizarMascota,
  eliminarMascota,
} from "../api/mascotas";

const FORM_VACIO = { nombre: "", especie: "", raza: "", edad: "", id_dueno: "" };

export default function Mascotas() {
  const { esVeterinario } = useAuth();
  const [mascotas, setMascotas] = useState([]);
  const [duenos, setDuenos] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");

  async function cargar() {
    try {
      if (esVeterinario) {
        const [listaMascotas, listaDuenos] = await Promise.all([
          listarMascotas(),
          listarDuenos(),
        ]);
        setMascotas(listaMascotas);
        setDuenos(listaDuenos);
      } else {
        setMascotas(await listarMascotas());
      }
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [esVeterinario]);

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
      ...(esVeterinario ? { id_dueno: parseInt(form.id_dueno, 10) } : {}),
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

  function cancelar() {
    setEditandoId(null);
    setForm(FORM_VACIO);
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
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-sunset-50 text-sunset-600 p-3 rounded-xl">
          <Cat size={22} />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">
            {esVeterinario ? "Mascotas" : "Mis mascotas"}
          </h1>
          <p className="text-sm text-gray-500">
            {esVeterinario ? "Pacientes registrados en la clínica." : "Tus pacientes registrados."}
          </p>
        </div>
      </div>

      {error && (
        <p className="bg-red-50 text-red-700 text-sm rounded-lg px-3 py-2 mb-4">{error}</p>
      )}

      <form
        onSubmit={manejarSubmit}
        className={`bg-white rounded-xl shadow-soft p-5 mb-6 grid grid-cols-1 sm:grid-cols-3 ${
          esVeterinario ? "lg:grid-cols-6" : "lg:grid-cols-5"
        } gap-3`}
      >
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400"
          placeholder="Especie"
          value={form.especie}
          onChange={(e) => setForm({ ...form, especie: e.target.value })}
          required
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400"
          placeholder="Raza"
          value={form.raza}
          onChange={(e) => setForm({ ...form, raza: e.target.value })}
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400"
          placeholder="Edad"
          type="number"
          value={form.edad}
          onChange={(e) => setForm({ ...form, edad: e.target.value })}
        />
        {esVeterinario && (
          <select
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400"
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
        )}
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 flex items-center justify-center gap-1.5 bg-sunset-500 hover:bg-sunset-600 text-white font-semibold text-sm rounded-lg px-3 py-2.5 transition-colors"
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
              <th className="px-5 py-3 font-semibold">Especie</th>
              <th className="px-5 py-3 font-semibold">Raza</th>
              <th className="px-5 py-3 font-semibold">Edad</th>
              {esVeterinario && <th className="px-5 py-3 font-semibold">Dueño</th>}
              <th className="px-5 py-3 font-semibold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {mascotas.map((mascota) => (
              <tr key={mascota.id_mascota} className="hover:bg-gray-50">
                <td className="px-5 py-3 font-medium text-gray-800">{mascota.nombre}</td>
                <td className="px-5 py-3">
                  <span className="bg-sunset-50 text-sunset-700 text-xs font-semibold px-2 py-1 rounded-full">
                    {mascota.especie}
                  </span>
                </td>
                <td className="px-5 py-3 text-gray-600">{mascota.raza || "—"}</td>
                <td className="px-5 py-3 text-gray-600">{mascota.edad ?? "—"}</td>
                {esVeterinario && (
                  <td className="px-5 py-3 text-gray-600">{nombreDeDueno(mascota.id_dueno)}</td>
                )}
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => editar(mascota)}
                      className="text-gray-400 hover:text-brand-600"
                      title="Editar"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => borrar(mascota.id_mascota)}
                      className="text-gray-400 hover:text-red-600"
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {mascotas.length === 0 && (
              <tr>
                <td className="px-5 py-8 text-center text-gray-400" colSpan={esVeterinario ? 6 : 5}>
                  No hay mascotas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
