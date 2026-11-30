import { Link, useParams, Navigate } from "react-router-dom";

export function DetallesProducto({ productos }) {
  const { id } = useParams();
  const producto = productos.find((item) => String(item.id) === id);
  if (!producto) {
    return <Navigate to="/Error404" replace />;
  } else {
    return (
      <div>
        <h2>Detalles del producto</h2>
        <p>ID: {producto.id}</p>
        <p>Nombre: {producto.title}</p>
        <p>Precio: {producto.price}</p>
        <p>Categoria: {producto.category}</p>
        <p>Descripción: {producto.descripcion}</p>
        <p>Stock: {producto.stock}</p>
      </div>
    );
  }
}
