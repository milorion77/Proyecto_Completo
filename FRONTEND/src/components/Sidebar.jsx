import { NavLink } from "react-router-dom";
import {
  PawPrint,
  LayoutDashboard,
  Users,
  Cat,
  CalendarHeart,
  UserCircle,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const ITEM_BASE =
  "flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors";
const ITEM_ACTIVO = "bg-brand-600 text-white";
const ITEM_INACTIVO = "text-brand-100/80 hover:bg-brand-800 hover:text-white";

export default function Sidebar() {
  const { usuario, esVeterinario, logout } = useAuth();

  const enlace = (activo) => `${ITEM_BASE} ${activo ? ITEM_ACTIVO : ITEM_INACTIVO}`;

  return (
    <aside className="w-64 shrink-0 bg-brand-900 min-h-screen flex flex-col px-4 py-6">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="bg-brand-500 text-white p-2 rounded-lg">
          <PawPrint size={18} strokeWidth={2.4} />
        </div>
        <span className="text-white font-extrabold tracking-tight">VetCare</span>
      </div>

      <nav className="flex flex-col gap-1">
        <NavLink to="/" end className={({ isActive }) => enlace(isActive)}>
          <LayoutDashboard size={17} /> Panel
        </NavLink>

        {esVeterinario && (
          <NavLink to="/duenos" className={({ isActive }) => enlace(isActive)}>
            <Users size={17} /> Dueños
          </NavLink>
        )}

        <NavLink to="/mascotas" className={({ isActive }) => enlace(isActive)}>
          <Cat size={17} /> {esVeterinario ? "Mascotas" : "Mis mascotas"}
        </NavLink>

        <NavLink to="/citas" className={({ isActive }) => enlace(isActive)}>
          <CalendarHeart size={17} /> {esVeterinario ? "Citas" : "Mis citas"}
        </NavLink>

        <NavLink to="/perfil" className={({ isActive }) => enlace(isActive)}>
          <UserCircle size={17} /> Mi perfil
        </NavLink>
      </nav>

      <div className="mt-auto pt-6 border-t border-brand-800">
        <div className="px-2 mb-3">
          <p className="text-white text-sm font-semibold truncate">{usuario?.nombre}</p>
          <p className="text-brand-300 text-xs uppercase tracking-wide">
            {usuario?.rol === "VETERINARIO" ? "Veterinario" : "Cliente"}
          </p>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-brand-100/80 hover:bg-brand-800 hover:text-white transition-colors"
        >
          <LogOut size={17} /> Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
