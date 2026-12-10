import { useEffect, useState } from "react";
import { Users, Cat, CalendarHeart, Stethoscope } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { listarDuenos } from "../api/duenos";
import { listarMascotas } from "../api/mascotas";
import { listarCitas } from "../api/citas";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const { usuario, esVeterinario } = useAuth();
  const [duenos, setDuenos] = useState([]);
  const [mascotas, setMascotas] = useState([]);
  const [citas, setCitas] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const [listaMascotas, listaCitas] = await Promise.all([
          listarMascotas(),
          listarCitas(),
        ]);
        setMascotas(listaMascotas);
        setCitas(listaCitas);
        if (esVeterinario) setDuenos(await listarDuenos());
      } catch (err) {
        setError(err.message);
      }
    }
    cargar();
  }, [esVeterinario]);

  const proximasCitas = [...citas]
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
    .slice(0, 5);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <p className="text-sm text-brand-600 font-semibold uppercase tracking-wide">
        {new Date().toLocaleDateString("es-CO", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })}
      </p>
      <h1 className="text-2xl font-extrabold text-gray-900 mt-1">
        Hola, {usuario?.nombre?.split(" ")[0]} 👋
      </h1>
      <p className="text-gray-500 mt-1">
        {esVeterinario
          ? "Este es el resumen general de la clínica."
          : "Este es el resumen de tus mascotas."}
      </p>

      {error && (
        <p className="bg-red-50 text-red-700 text-sm rounded-lg px-3 py-2 mt-4">{error}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {esVeterinario && (
          <StatCard icon={Users} label="Dueños registrados" value={duenos.length} />
        )}
        <StatCard
          icon={Cat}
          label={esVeterinario ? "Mascotas registradas" : "Mis mascotas"}
          value={mascotas.length}
          tint="sunset"
        />
        <StatCard
          icon={CalendarHeart}
          label={esVeterinario ? "Citas agendadas" : "Mis citas"}
          value={citas.length}
        />
      </div>

      <div className="bg-white rounded-xl shadow-soft mt-8 overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
          <Stethoscope size={17} className="text-brand-600" />
          <h2 className="font-bold text-gray-800 text-sm">Próximas citas</h2>
        </div>
        {proximasCitas.length === 0 ? (
          <p className="text-sm text-gray-500 px-5 py-6">No hay citas registradas todavía.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {proximasCitas.map((cita) => (
              <li key={cita.id_cita} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-gray-800">{cita.motivo}</p>
                  <p className="text-xs text-gray-500">{cita.fecha}</p>
                </div>
                <span className="text-sm font-semibold text-brand-700">
                  $ {Number(cita.costo).toLocaleString("es-CO")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
