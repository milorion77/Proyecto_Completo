import { useState } from "react";
import Duenos from "./pages/Duenos";
import Mascotas from "./pages/Mascotas";
import Citas from "./pages/Citas";

const VISTAS = {
  duenos: { etiqueta: "Dueños", Componente: Duenos },
  mascotas: { etiqueta: "Mascotas", Componente: Mascotas },
  citas: { etiqueta: "Citas", Componente: Citas },
};

function App() {
  const [vistaActual, setVistaActual] = useState("duenos");
  const { Componente } = VISTAS[vistaActual];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-6">
          <span className="text-lg font-bold text-blue-600">🐾 VetCare</span>
          {Object.entries(VISTAS).map(([clave, { etiqueta }]) => (
            <button
              key={clave}
              onClick={() => setVistaActual(clave)}
              className={`text-sm px-3 py-1.5 rounded-md ${
                vistaActual === clave
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {etiqueta}
            </button>
          ))}
        </div>
      </nav>
      <Componente />
    </div>
  );
}

export default App;
