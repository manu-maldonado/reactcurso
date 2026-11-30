import { Link } from "react-router-dom";

export function Error404() {
  return (
    <section>
      <br />
      <br />
      <h2>404 — Página no encontrada</h2>
      <p>La ruta que estás intentando visitar no existe.</p>
      <Link to="/">Ir al Inicio</Link>
      <br />
    </section>
  );
}
