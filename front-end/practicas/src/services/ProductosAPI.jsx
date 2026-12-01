import { useEffect, useState } from "react";
import { getProducts } from "./services/productService";
import { GetAllProducts } from "./GetAllProducts";

export function ProductosAPI() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarProductos() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    cargarProductos();
  }, []);

  function handleEdit(producto) {
    alert(`Editar: ${producto.nombre}`);
  }

  function handleRemove(id) {
    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );
  }

  if (loading) return <p>Cargando productos...</p>;

  if (error) return <p>Error: {error}</p>;

  return (
    <section>
      <h2>Catálogo DummyJSON</h2>

      <GetAllProducts
        products={products}
        onEdit={handleEdit}
        onRemove={handleRemove}
      />
    </section>
  );
}
