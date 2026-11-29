import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { productService } from "./services/productService";

export function DetalleProducto() {

  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const controller = new AbortController();

    const cargarProducto = async () => {
      try {
        setLoading(true);
        setError(null);
        setProducto(null);

        const datos = await productService.obtenerProducto(
          id,
          { signal: controller.signal }
        );

        if (!controller.signal.aborted) {
          setProducto(datos);
        }

      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.status === 404
              ? "Producto no encontrado"
              : err.message
          );
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    cargarProducto();

    return () => controller.abort();

  }, [id]);

  if (isLoading) {
    return <h4>Cargando producto...</h4>;
  }

  if (error || !producto) {
    return (
      <div>
        <h2>{error || "Producto no encontrado"}</h2>
        <Link to="/catalogo">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Detalle del producto</h2>

      <h3>{producto.nombre}</h3>

      <p>ID: {producto.id}</p>
      <p>Precio: ${producto.precio}</p>
      <p>Stock: {producto.stock}</p>
      <p>Categoría: {producto.categoria}</p>

      <Link to="/catalogo">
        Volver al catálogo
      </Link>
    </div>
  );
}