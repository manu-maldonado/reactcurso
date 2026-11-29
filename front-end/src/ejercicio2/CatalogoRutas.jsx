import { Link } from "react-router-dom";
import "./ejercicio2.css";
import { perfumesEjemplo } from "../ejercicio1/perfumesEjemplo.js";

export function CatalogoRutas() {
  return (
    <section className="ej2">
      <h2>Ejercicio 2</h2>
      <h3>Catálogo de perfumes con rutas</h3>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Categoría</th>
            <th>Detalle</th>
          </tr>
        </thead>
        <tbody>
          {perfumesEjemplo.map((perfume) => (
            <tr key={perfume.id}>
              <td>{perfume.id}</td>
              <td>{perfume.nombre}</td>
              <td>${perfume.precio}</td>
              <td>{perfume.categoria}</td>
              <td>
                <Link to={`/ejercicio-2/perfume/${perfume.id}`}>Ver detalle</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
