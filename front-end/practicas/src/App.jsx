import { useState } from "react";
import "./App.css";

import { UseEffectSinArreglo } from "./ejercicios/useEffect/UseEffectSinArreglo.jsx";
import { UseEffectArregloVacio } from "./ejercicios/useEffect/UseEffectArregloVacio.jsx";
import { UseEffectVariables } from "./ejercicios/useEffect/UseEffectVariables.jsx";
import { UseEffectCleanup } from "./ejercicios/useEffect/UseEffectCleanup.jsx";
import UseEffectCargaAsincrona from "./ejercicios/useEffect/UseEffectCargaAsincrona.jsx";
import { ProductosAPI } from "./ProductosAPI.jsx";

const ejercicios = [
  {
    id: "sin-arreglo",
    nombre: "useEffect sin arreglo",
    descripcion: "Ejecutar efectos después de cada renderizado.",
    componente: UseEffectSinArreglo,
  },
  {
    id: "arreglo-vacio",
    nombre: "useEffect con arreglo vacío",
    descripcion: "Ejecutar el efecto solamente al montar el componente.",
    componente: UseEffectArregloVacio,
  },
  {
    id: "variables",
    nombre: "useEffect con variables",
    descripcion: "Controlar los cambios mediante dependencias.",
    componente: UseEffectVariables,
  },
  {
    id: "cleanup",
    nombre: "useEffect Cleanup",
    descripcion: "Limpiar efectos y evitar procesos innecesarios.",
    componente: UseEffectCleanup,
  },
  {
    id: "carga-asincrona",
    nombre: "Carga asíncrona",
    descripcion: "Spinners, errores, temporizadores y cleanup.",
    componente: UseEffectCargaAsincrona,
  },
];

function App() {
  const [seccion, setSeccion] = useState("inicio");
  const [ejercicioSeleccionado, setEjercicioSeleccionado] =
    useState(null);

  const ejercicio = ejercicios.find(
    (item) => item.id === ejercicioSeleccionado
  );

  const ComponenteEjercicio = ejercicio?.componente;

  function abrirEjercicio(id) {
    setEjercicioSeleccionado(id);
    setSeccion("ejercicio");
  }

  function volverInicio() {
    setSeccion("inicio");
    setEjercicioSeleccionado(null);
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2 className="logo">⚛ ReactPracticas</h2>

        <nav>
          <p className="menu-title">MENÚ PRINCIPAL</p>

          <button
            className={seccion === "inicio" ? "active" : ""}
            onClick={volverInicio}
          >
            🏠 Inicio
          </button>

          <p className="menu-title">EJERCICIOS</p>

          <button
            className={seccion === "lista" ? "active" : ""}
            onClick={() => setSeccion("lista")}
          >
            🔄 useEffect
          </button>

          {/* <button onClick={() => setSeccion("usestate")}>
            📦 useState
          </button> */}

          {/* <button onClick={() => setSeccion("componentes")}>
            🧩 Componentes
          </button> */}

          <button onClick={() => setSeccion("api")}>
            🌐 Consumo de API
          </button>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Entregables</h2>
            <p>Carga Asincrona Simulada</p>
            <p>Integración API Externa</p>
            <p>Suite de Test Verdes (desde terminal: npm run test:run o npm run test:coverage)</p>
          </div>

          <span className="user-avatar">R</span>
        </header>

        {seccion === "inicio" && (
          <section className="welcome">
            <h1>¡Bienvenido a ReactPracticas!</h1>
            <p>Explora los ejercicios</p>

            <button onClick={() => setSeccion("lista")}>
              Ver - Ir
            </button>
          </section>
        )}

        {seccion === "lista" && (
          <section className="exercise-section">
            <h1>Ejercicios de useEffect</h1>
            <p>Selecciona una actividad para comenzar.</p>

            <div className="exercise-grid">
              {ejercicios.map((item, index) => (
                <article className="exercise-card" key={item.id}>
                  <span className="card-icon">🔄</span>

                  <h3>{index + 1}. {item.nombre}</h3>

                  <p>{item.descripcion}</p>

                  <button
                    onClick={() => abrirEjercicio(item.id)}
                  >
                    Abrir ejercicio
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {seccion === "ejercicio" && ejercicio && (
          <section className="exercise-detail">
            <button onClick={() => setSeccion("lista")}>
              ← Volver a ejercicios
            </button>

            <h1>{ejercicio.nombre}</h1>
            <p>{ejercicio.descripcion}</p>

            <div className="exercise-workspace">
              <ComponenteEjercicio />
            </div>
          </section>
        )}

        {seccion === "usestate" && (
          <section className="welcome">
            <h1>Ejercicios de useState</h1>
            <p>Próximamente agregaremos estas actividades.</p>
          </section>
        )}

        {seccion === "componentes" && (
          <section className="welcome">
            <h1>Componentes React</h1>
            <p>Próximamente agregaremos estas actividades.</p>
          </section>
        )}

        {seccion === "api" && (
          <section className="exercise-section">
            <h1>Integración con API externa</h1>
            <ProductosAPI />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
