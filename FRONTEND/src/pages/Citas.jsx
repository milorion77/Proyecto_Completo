import { useEffect, useState } from "react";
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
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">Citas</h1>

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
          type="date"
          value={form.fecha}
          onChange={(e) => setForm({ ...form, fecha: e.target.value })}
          required
        />
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Motivo"
          value={form.motivo}
          onChange={(e) => setForm({ ...form, motivo: e.target.value })}
          required
        />
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Diagnóstico"
          value={form.diagnostico}
          onChange={(e) => setForm({ ...form, diagnostico: e.target.value })}
        />
        <input
          className="border rounded-md px-3 py-2 text-sm"
          placeholder="Costo"
          type="number"
          step="0.01"
          value={form.costo}
          onChange={(e) => setForm({ ...form, costo: e.target.value })}
          required
        />
        <select
          className="border rounded-md px-3 py-2 text-sm"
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
        <button
          type="submit"
          className="bg-blue-600 text-white text-sm rounded-md px-3 py-2 hover:bg-blue-700"
        >
          {editandoId ? "Guardar cambios" : "Crear cita"}
        </button>
      </form>

      <table className="w-full text-sm text-left border border-gray-200 rounded-md overflow-hidden">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-3 py-2">ID</th>
            <th className="px-3 py-2">Fecha</th>
            <th className="px-3 py-2">Motivo</th>
            <th className="px-3 py-2">Diagnóstico</th>
            <th className="px-3 py-2">Costo</th>
            <th className="px-3 py-2">Mascota</th>
            <th className="px-3 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((cita) => (
            <tr key={cita.id_cita} className="border-t border-gray-200">
              <td className="px-3 py-2">{cita.id_cita}</td>
              <td className="px-3 py-2">{cita.fecha}</td>
              <td className="px-3 py-2">{cita.motivo}</td>
              <td className="px-3 py-2">{cita.diagnostico || "-"}</td>
              <td className="px-3 py-2">
                $ {Number(cita.costo).toLocaleString("es-CO")}
              </td>
              <td className="px-3 py-2">{nombreDeMascota(cita.id_mascota)}</td>
              <td className="px-3 py-2 space-x-2">
                <button
                  className="text-blue-600 hover:underline"
                  onClick={() => editar(cita)}
                >
                  Editar
                </button>
                <button
                  className="text-red-600 hover:underline"
                  onClick={() => borrar(cita.id_cita)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
          {citas.length === 0 && (
            <tr>
              <td className="px-3 py-4 text-gray-500" colSpan={7}>
                No hay citas registradas.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
