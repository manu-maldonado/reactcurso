import { Link } from "react-router-dom";
import { allProducts } from "../productosMock.js";

export function ListaCatalogo() {
  return (
    <div>
      <h2>Catálogo de productos</h2>

      <ul>
        {allProducts.map((producto) => (
          <li key={producto.id}>
            {producto.nombre} - ${producto.precio}{" "}
            <Link to={"/productos/" + producto.id}>Ver detalle</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
