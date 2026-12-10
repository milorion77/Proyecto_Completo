import { useEffect, useState } from "react";
import { CalendarHeart, Plus, Pencil, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { listarMascotas } from "../api/mascotas";
import {
  listarCitas,
  crearCita,
  actualizarCita,
  eliminarCita,
} from "../api/citas";

const FORM_VACIO = {
  fecha: "",
  motivo: "",
  diagnostico: "",
  costo: "",
  id_mascota: "",
};

export default function Citas() {
  const { esVeterinario } = useAuth();
  const [citas, setCitas] = useState([]);
  const [mascotas, setMascotas] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");

  async function cargar() {
    try {
      const [listaCitas, listaMascotas] = await Promise.all([
        listarCitas(),
        listarMascotas(),
      ]);
      setCitas(listaCitas);
      setMascotas(listaMascotas);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  function nombreDeMascota(id) {
    const mascota = mascotas.find((m) => m.id_mascota === id);
    return mascota ? mascota.nombre : `#${id}`;
  }

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setError("");
    const datos = {
      fecha: form.fecha,
      motivo: form.motivo,
      diagnostico: form.diagnostico || null,
      costo: parseFloat(form.costo || 0),
      id_mascota: parseInt(form.id_mascota, 10),
    };
    try {
      if (editandoId) {
        await actualizarCita(editandoId, datos);
      } else {
        await crearCita(datos);
      }
      setForm(FORM_VACIO);
      setEditandoId(null);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  function editar(cita) {
    setEditandoId(cita.id_cita);
    setForm({
      fecha: cita.fecha,
      motivo: cita.motivo,
      diagnostico: cita.diagnostico || "",
      costo: String(cita.costo),
      id_mascota: String(cita.id_mascota),
    });
  }

  function cancelar() {
    setEditandoId(null);
    setForm(FORM_VACIO);
  }

  async function borrar(id) {
    setError("");
    try {
      await eliminarCita(id);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-brand-50 text-brand-600 p-3 rounded-xl">
          <CalendarHeart size={22} />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">
            {esVeterinario ? "Citas" : "Mis citas"}
          </h1>
          <p className="text-sm text-gray-500">
            {esVeterinario ? "Consultas agendadas en la clínica." : "Tus consultas agendadas."}
          </p>
        </div>
      </div>

      {error && (
        <p className="bg-red-50 text-red-700 text-sm rounded-lg px-3 py-2 mb-4">{error}</p>
      )}

      <form
        onSubmit={manejarSubmit}
        className="bg-white rounded-xl shadow-soft p-5 mb-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3"
      >
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          type="date"
          value={form.fecha}
          onChange={(e) => setForm({ ...form, fecha: e.target.value })}
          required
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          placeholder="Motivo"
          value={form.motivo}
          onChange={(e) => setForm({ ...form, motivo: e.target.value })}
          required
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          placeholder="Diagnóstico"
          value={form.diagnostico}
          onChange={(e) => setForm({ ...form, diagnostico: e.target.value })}
        />
        <input
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          placeholder="Costo"
          type="number"
          step="0.01"
          value={form.costo}
          onChange={(e) => setForm({ ...form, costo: e.target.value })}
          required
        />
        <select
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          value={form.id_mascota}
          onChange={(e) => setForm({ ...form, id_mascota: e.target.value })}
          required
        >
          <option value="">Mascota...</option>
          {mascotas.map((mascota) => (
            <option key={mascota.id_mascota} value={mascota.id_mascota}>
              {mascota.nombre}
            </option>
          ))}
        </select>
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
              <th className="px-5 py-3 font-semibold">Fecha</th>
              <th className="px-5 py-3 font-semibold">Motivo</th>
              <th className="px-5 py-3 font-semibold">Diagnóstico</th>
              <th className="px-5 py-3 font-semibold">Costo</th>
              <th className="px-5 py-3 font-semibold">Mascota</th>
              <th className="px-5 py-3 font-semibold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {citas.map((cita) => (
              <tr key={cita.id_cita} className="hover:bg-gray-50">
                <td className="px-5 py-3 text-gray-600">{cita.fecha}</td>
                <td className="px-5 py-3 font-medium text-gray-800">{cita.motivo}</td>
                <td className="px-5 py-3 text-gray-600">{cita.diagnostico || "—"}</td>
                <td className="px-5 py-3 font-semibold text-brand-700">
                  $ {Number(cita.costo).toLocaleString("es-CO")}
                </td>
                <td className="px-5 py-3 text-gray-600">{nombreDeMascota(cita.id_mascota)}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => editar(cita)}
                      className="text-gray-400 hover:text-brand-600"
                      title="Editar"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => borrar(cita.id_cita)}
                      className="text-gray-400 hover:text-red-600"
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {citas.length === 0 && (
              <tr>
                <td className="px-5 py-8 text-center text-gray-400" colSpan={6}>
                  No hay citas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
