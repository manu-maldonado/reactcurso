
import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";

import { UseEffectSinArreglo } from "./UseEffectSinArreglo.jsx";
import { UseEffectArregloVacio } from "./UseEffectArregloVacio.jsx";
import { UseEffectVariables } from "./UseEffectVariables.jsx";
import { UseEffectCleanup } from "./UseEffectCleanup.jsx";
import { SearchTermBox } from "./SearchTermBox.jsx";
import { Calculadora } from "./Calculadora.jsx";

export function Ejercicios() {

  const [count, setCount] = useState(0);
  const [saludo, setSaludo] = useState("Hola desconocido");

  return (
    <>
      <h2>Ejercicios de clase</h2>

      <section id="center">

        <div className="hero">
          <img
            src={heroImg}
            className="base"
            width="170"
            height="179"
            alt=""
          />
          <img
            src={reactLogo}
            className="framework"
            alt="React logo"
          />
          <img
            src={viteLogo}
            className="vite"
            alt="Vite logo"
          />
        </div>

        <div>
          <h2>Consulta de API</h2>
          <SearchTermBox />

          <h2>Ejercicios de useEffect</h2>
          <UseEffectSinArreglo />
          <UseEffectArregloVacio />
          <UseEffectVariables />
          <UseEffectCleanup />
        </div>

        <h2>Calculadora</h2>
        <Calculadora />

        <h2>Contador</h2>

        <label>Count is {count}</label>

        <button
          type="button"
          className="counter"
          onClick={() => setCount(count => count + 1)}
        >
          +
        </button>

        <button
          type="button"
          className="counter"
          onClick={() => setCount(count => count - 1)}
        >
          -
        </button>

        <button
          type="button"
          className="counter"
          onClick={() => setCount(0)}
        >
          Reset
        </button>

        <h2>Saludo dinámico</h2>

        <input
          placeholder="Escribe un saludo"
          onInput={evt => setSaludo(evt.target.value)}
        />

        <h4>{saludo}</h4>

      </section>
    </>
  );
}
