import { useEffect, useState } from "react";
import { getProducts } from "./services/productService";

export function ProductosAPI() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("todas");
  const [ordenPrecio, setOrdenPrecio] = useState("menor");
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 8;

  useEffect(() => {
    async function cargarProductos() {
      try {
        setLoading(true);
        setError(null);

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

  if (loading) {
    return <p>Cargando productos...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  const categorias = [
    ...new Set(products.map((product) => product.categoria)),
  ];

  const productosFiltrados =
    categoriaSeleccionada === "todas"
      ? products
      : products.filter(
        (product) => product.categoria === categoriaSeleccionada
      );

  const productosOrdenados = [...productosFiltrados].sort(
    (a, b) => {
      return ordenPrecio === "menor"
        ? a.precio - b.precio
        : b.precio - a.precio;
    }
  );

  const totalPaginas = Math.ceil(
    productosOrdenados.length / productosPorPagina
  );

  const indiceInicial = (paginaActual - 1) * productosPorPagina;

  const productosPaginados = productosOrdenados.slice(
    indiceInicial,
    indiceInicial + productosPorPagina
  );



  return (
    <section>
      {selectedProduct ? (
        <article className="product-detail">
          <button
            type="button"
            onClick={() => setSelectedProduct(null)}
          >
            ← Regresar al catálogo
          </button>

          <img
            src={selectedProduct.imagen}
            alt={selectedProduct.nombre}
            width="250"
          />

          <h2>{selectedProduct.nombre}</h2>

          <p>
            <strong>Descripción:</strong>{" "}
            {selectedProduct.descripcion}
          </p>

          <p>
            <strong>Precio:</strong> ${selectedProduct.precio}
          </p>

          <p>
            <strong>Stock:</strong> {selectedProduct.stock}
          </p>

          <p>
            <strong>Categoría:</strong> {selectedProduct.categoria}
          </p>
        </article>
      ) : (
        <>
          {/* Aquí permanecerá el catálogo */}
        </>
      )}
      <h2>Productos desde DummyJSON</h2>

      <div className="category-filter">
        <label htmlFor="categoria">
          Filtrar por categoría:
        </label>

        <select
          id="categoria"
          value={categoriaSeleccionada}
          onChange={(e) => setCategoriaSeleccionada(e.target.value)}
        >
          <option value="todas">Todas las categorías</option>

          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>

      </div>

      <div className="price-sort">
        <label htmlFor="ordenPrecio">
          Ordenar por precio:
        </label>

        <select
          id="ordenPrecio"
          value={ordenPrecio}
          onChange={(e) => setOrdenPrecio(e.target.value)}
        >
          <option value="menor">Menor a mayor</option>
          <option value="mayor">Mayor a menor</option>
        </select>
      </div>

      <div className="products-grid">
        {productosPaginados.map((product) => (
          <article
            key={product.id}
            className="product-card"
            onClick={() => setSelectedProduct(product)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={product.imagen}
              alt={product.nombre}
              width="120"
            />

            <h3>{product.nombre}</h3>
            <p>Precio: ${product.precio}</p>
            <p>Stock: {product.stock}</p>
            <p>Categoría: {product.categoria}</p>
          </article>
        ))}


      </div>

      <div className="pagination">

        <button
          type="button"
          onClick={() => setPaginaActual((pagina) => pagina - 1)}
          disabled={paginaActual === 1}
        >
          ← Anterior
        </button>

        <span>
          Página {paginaActual} de {totalPaginas || 1}
        </span>

        <button
          type="button"
          onClick={() => setPaginaActual((pagina) => pagina + 1)}
          disabled={paginaActual === totalPaginas || totalPaginas === 0}
        >
          Siguiente →
        </button>

      </div>
    </section>
  );
}
