import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { allProducts }  from './productosMock.js'
import { Catalogo } from './Catalogo.jsx'
import { UseEffectSinArreglo } from './UseEffectSinArreglo.jsx'
import { UseEffectArregloVacio } from './UseEffectArregloVacio.jsx'
import { UseEffectVariables } from './UseEffectVariables.jsx'
import { UseEffectCleanup } from './UseEffectCleanup.jsx'
import { SearchTermBox } from './SearchTermBox.jsx'
import { PostCreate, PostDelete, PostDetail, PostFilter, PostList, PostUpdate } from './PostDetail.jsx'
import { Home } from './Home.jsx'
import { DetallePlaceHolder } from './DetallePlaceHolder.jsx'
import { MiniCatalogo } from './MiniCatalogo/MiniCatalogo.jsx'
import { ListaCatalogo } from './CatalogoRutas/ListaCatalogo.jsx'
import { DetalleProducto } from './CatalogoRutas/DetalleProducto.jsx'
import { PaginaNoEncontrada } from './CatalogoRutas/PaginaNoEncontrada.jsx'
import { CatalogoApi } from './CatalogoApi/CatalogoApi.jsx'
import { SearchProduct } from "./SearchProduct"
import { Calculadora } from "./Calculadora.jsx"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);
  const [saludo, setSaludo] = useState("Hola desconocido");

  return (
    <>
      <BrowserRouter>
        <main>
          <section id="center">
            <div className="hero">
              <img src={heroImg} className="base" width="170" height="179" alt="" />
              <img src={reactLogo} className="framework" alt="React logo" />
              <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
            <div>
              <h1>Get started</h1>
              <h3>Call Api search</h3>
              <SearchTermBox />
              <h2>------Ejercicios jsonplaceholder------</h2>
              <h2>------GET------</h2>
              <PostDetail />
              <h2>------CREATE------</h2>
              <PostCreate />
              <h2>------UPDATE------</h2>
              <PostUpdate />
              <h2>------DELETE------</h2>
              <PostDelete />
              <h2>------LIST------</h2>
              <PostList />
              <h2>------FILTER------</h2>
              <PostFilter />
              <h2>------Termina Ejercicios jsonplaceholder------</h2>
              <h2>------Ejercicio 1: Mini-catálogo estático------</h2>
              <MiniCatalogo />
              <h2>------Ejercicio 2: Catálogo con rutas------</h2>
              <p>Para probarlo:</p>
              <ul>
                <li>Da clic en "Productos" para ver la lista.</li>
                <li>Da clic en "Ver detalle" para ver un producto.</li>
                <li>Escribe /productos/999 en la dirección para ver un producto que no existe.</li>
                <li>Escribe /cualquiercosa en la dirección para ver la página 404.</li>
                <li>Da clic en "Reiniciar" para volver al inicio.</li>
              </ul>
              <nav>
                <Link to="/">Reiniciar</Link>
                {" | "}
                <Link to="/productos">Productos</Link>
              </nav>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/detalle/:id" element={<DetallePlaceHolder />} />
                <Route path="/contact" element={<h1>Contact</h1>} />
                <Route path="/productos" element={<ListaCatalogo />} />
                <Route path="/productos/:id" element={<DetalleProducto />} />
                <Route path="*" element={<PaginaNoEncontrada />} />
              </Routes>
              <h2>------Ejercicio 3: Integración con API externa------</h2>
              <CatalogoApi />
              <p>
                Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
              </p>
              <UseEffectSinArreglo />
              <UseEffectArregloVacio />
              <UseEffectVariables />
              <UseEffectCleanup />
            </div>
            <Calculadora />
            <SearchProduct products={allProducts} />
            <label>Count is {count}</label>
            <button
              type="button"
              className="counter"
              onClick={() => setCount((count) => count + 1)}
            >
              +
            </button>
            <button
              type="button"
              className="counter"
              onClick={() => setCount((count) => count - 1)}
            >
              -
            </button>
            <button
              type="button"
              className="counter"
              onClick={() => setCount(() => 0)}
            >
              {" "}
              reset
            </button>
          </section>

          <input
            onInput={(evt) => {
              setSaludo(evt.target.value);
            }}
          ></input>

          <h4>{saludo}</h4>
          <div className="ticks"></div>
      <Catalogo products={allProducts}/>
          <section id="next-steps">
            <div id="docs">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#documentation-icon"></use>
              </svg>
              <h2>Documentation</h2>
              <p>Your questions, answered</p>
              <ul>
                <li>
                  <a href="https://vite.dev/" target="_blank">
                    <img className="logo" src={viteLogo} alt="" />
                    Explore Vite
                  </a>
                </li>
                <li>
                  <a href="https://react.dev/" target="_blank">
                    <img className="button-icon" src={reactLogo} alt="" />
                    Learn more
                  </a>
                </li>
              </ul>
            </div>
            <div id="social">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#social-icon"></use>
              </svg>
              <h2>Connect with us</h2>
              <p>Join the Vite community</p>
              <ul>
                <li>
                  <a href="https://github.com/vitejs/vite" target="_blank">
                    <svg
                      className="button-icon"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <use href="/icons.svg#github-icon"></use>
                    </svg>
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="https://chat.vite.dev/" target="_blank">
                    <svg
                      className="button-icon"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <use href="/icons.svg#discord-icon"></use>
                    </svg>
                    Discord
                  </a>
                </li>
                <li>
                  <a href="https://x.com/vite_js" target="_blank">
                    <svg
                      className="button-icon"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <use href="/icons.svg#x-icon"></use>
                    </svg>
                    X.com
                  </a>
                </li>
                <li>
                  <a href="https://bsky.app/profile/vite.dev" target="_blank">
                    <svg
                      className="button-icon"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <use href="/icons.svg#bluesky-icon"></use>
                    </svg>
                    Bluesky
                  </a>
                </li>
              </ul>
            </div>
          </section>

          <div className="ticks"></div>
          <section id="spacer"></section>
        </main>
      </BrowserRouter>
    </>
  );
}

export default App;
