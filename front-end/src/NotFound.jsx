import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div>
      <h1>404</h1>

      <h2>Página no encontrada</h2>

      <p>La página que estás buscando no existe.</p>

      <Link to="/">
        Volver al inicio
      </Link>

      <p>
        <Link to="/catalogo">
          Ir al catálogo
        </Link>
      </p>
    </div>
  );
}
