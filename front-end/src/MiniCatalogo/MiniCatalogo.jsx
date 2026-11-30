import { useState } from "react";
import { allProducts } from "../productosMock.js";
import { ListaProductos } from "./ListaProductos.jsx";
import { FormularioProducto } from "./FormularioProducto.jsx";

export function MiniCatalogo() {
  const [productos, setProductos] = useState(allProducts);
  const [busqueda, setBusqueda] = useState("");

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  function agregarProducto(nuevoProducto) {
    setProductos([...productos, nuevoProducto]);
  }

  return (
    <div>
      <h2>Mini catálogo</h2>

      <input
        type="text"
        placeholder="Buscar producto"
        value={busqueda}
        onChange={(evt) => setBusqueda(evt.target.value)}
      />

      <ListaProductos productos={productosFiltrados} />

      <FormularioProducto onAgregar={agregarProducto} />
    </div>
  );
}
