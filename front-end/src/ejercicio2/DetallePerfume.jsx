import { Link, useParams } from "react-router-dom";
import "./ejercicio2.css";
import { perfumesEjemplo } from "../ejercicio1/perfumesEjemplo.js";
import { PaginaNoEncontrada } from "../PaginaNoEncontrada.jsx";

export function DetallePerfume() {
  const { id } = useParams();
  const perfumesEncontrados = perfumesEjemplo.filter(
    (item) => item.id === Number(id)
  );
  const perfume = perfumesEncontrados[0];

  if (!perfume) return <PaginaNoEncontrada />;

  return (
    <section className="ej2">
      <h2>{perfume.nombre}</h2>
      <p>
        <strong>Precio:</strong> ${perfume.precio}
      </p>
      <p>
        <strong>Stock:</strong> {perfume.stock === 0 ? "Agotado" : perfume.stock}
      </p>
      <p>
        <strong>Categoría:</strong> {perfume.categoria}
      </p>
      <p>{perfume.descripcion}</p>
      <Link to="/ejercicio-2">Volver al catálogo</Link>
    </section>
  );
}
