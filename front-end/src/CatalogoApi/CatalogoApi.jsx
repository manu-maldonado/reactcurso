import { useState } from "react";
import { useAsync } from "../hooks/useAsync";
import { ErrorPanel } from "../components/ErrorPanel";
import { ListaProductos } from "../MiniCatalogo/ListaProductos.jsx";
import { obtenerProductos } from "./servicioProductos.js";

export function CatalogoApi() {
  const [busqueda, setBusqueda] = useState("");

  const {
    data: productos,
    loading: cargando,
    error,
    recargar,
  } = useAsync((senal) => obtenerProductos(senal), []);

  if (cargando) {
    return <p>Cargando productos...</p>;
  }

  if (error) {
    return <ErrorPanel error={error} onRetry={recargar} />;
  }

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h2>Catálogo desde DummyJSON</h2>

      <input
        type="text"
        placeholder="Buscar producto"
        value={busqueda}
        onChange={(evt) => setBusqueda(evt.target.value)}
      />

      <ListaProductos productos={productosFiltrados} />
    </div>
  );
}
