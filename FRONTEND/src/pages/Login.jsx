import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PawPrint, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, cargando } = useAuth();
  const navegar = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setError("");
    try {
      await login(email, password);
      navegar("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-brand-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-brand-500 text-white p-2.5 rounded-xl">
            <PawPrint size={22} strokeWidth={2.4} />
          </div>
          <span className="text-white text-xl font-extrabold tracking-tight">VetCare</span>
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-8">
          <h1 className="text-2xl font-extrabold text-brand-900 mb-1">Inicia sesión</h1>
          <p className="text-sm text-gray-500 mb-6">
            Accede con tu cuenta de veterinario o de cliente.
          </p>

          {error && (
            <p className="bg-red-50 text-red-700 text-sm rounded-lg px-3 py-2 mb-4">{error}</p>
          )}

          <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Email
              </label>
              <input
                type="email"
                className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                placeholder="tucorreo@vetcare.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Contraseña
              </label>
              <input
                type="password"
                className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="mt-2 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold text-sm rounded-lg px-4 py-2.5 transition-colors"
            >
              <LogIn size={16} /> {cargando ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            ¿No tienes cuenta?{" "}
            <Link to="/registro" className="text-brand-600 font-semibold hover:underline">
              Regístrate
            </Link>
          </p>
        </div>

        <div className="mt-6 bg-brand-800/60 text-brand-100 text-xs rounded-xl p-4 leading-relaxed">
          <b className="text-white">Cuentas de prueba:</b>
          <br />
          Veterinario → veterinario@vetcare.com / vetcare123
          <br />
          Cliente → cliente@vetcare.com / vetcare123
        </div>
      </div>
    </div>
  );
}
