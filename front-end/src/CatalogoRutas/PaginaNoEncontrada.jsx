import { Link } from "react-router-dom";

export function PaginaNoEncontrada() {
  return (
    <div>
      <h2>404 - Página no encontrada</h2>
      <p>La página que buscas no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
}
