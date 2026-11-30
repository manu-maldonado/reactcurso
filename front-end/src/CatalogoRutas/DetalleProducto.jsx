import { Link, useParams } from "react-router-dom";
import { allProducts } from "../productosMock.js";

export function DetalleProducto() {
  const { id } = useParams();

  const producto = allProducts.find((p) => p.id === id);

  if (producto === undefined) {
    return (
      <div>
        <h2>Producto no encontrado</h2>
        <p>No existe un producto con el id {id}.</p>
        <Link to="/productos">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{producto.nombre}</h2>
      <p>Precio: ${producto.precio}</p>
      <p>Stock: {producto.stock}</p>
      <p>Categoría: {producto.categoria}</p>
      <Link to="/productos">Volver al catálogo</Link>
    </div>
  );
}
