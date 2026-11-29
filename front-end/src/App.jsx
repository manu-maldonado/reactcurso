
import "./App.css";

import { Catalogo } from "./Catalogo.jsx";
import { PruebaHTTP } from "./PruebaHTTP.jsx";
import { Home } from "./Home.jsx";
import { DetallePlaceHolder } from "./DetallePlaceHolder.jsx";
import { DetalleProducto } from "./DetalleProducto";
import { NotFound } from "./NotFound";
import { Ejercicios } from "./Ejercicios";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {

  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Inicio</Link>
        {" | "}
        <Link to="/catalogo">Catálogo</Link>
        {" | "}
        <Link to="/http">Pruebas HTTP</Link>
        {" | "}
        <Link to="/ejercicios">Ejercicios</Link>
      </nav>

      <main>
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/catalogo"
            element={<Catalogo />}
          />

          <Route
            path="/catalogo/:id"
            element={<DetalleProducto />}
          />

          <Route
            path="/http"
            element={<PruebaHTTP />}
          />

          <Route
            path="/ejercicios"
            element={<Ejercicios />}
          />

          <Route
            path="/detalle/:id"
            element={<DetallePlaceHolder />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </main>

    </BrowserRouter>
  );
}

export default App;
