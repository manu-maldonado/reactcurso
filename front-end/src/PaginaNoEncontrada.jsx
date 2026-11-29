import { Link } from "react-router-dom";

export function PaginaNoEncontrada() {
  return (
    <section>
      <h2>404</h2>
      <h3>Página no encontrada</h3>
      <p>La dirección que buscas no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}
