import { useState } from "react";

export function FormularioProducto({ onAgregar }) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [categoria, setCategoria] = useState("");

  function agregar() {
    if (nombre === "" || precio === "" || stock === "" || categoria === "") {
      alert("Llena todos los campos");
      return;
    }

    const nuevoProducto = {
      id: String(Date.now()),
      nombre: nombre,
      precio: Number(precio),
      stock: Number(stock),
      categoria: categoria,
    };

    onAgregar(nuevoProducto);

    setNombre("");
    setPrecio("");
    setStock("");
    setCategoria("");
  }

  return (
    <div>
      <h3>Agregar producto</h3>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(evt) => setNombre(evt.target.value)}
      />
      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(evt) => setPrecio(evt.target.value)}
      />
      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(evt) => setStock(evt.target.value)}
      />
      <input
        type="text"
        placeholder="Categoría"
        value={categoria}
        onChange={(evt) => setCategoria(evt.target.value)}
      />

      <button type="button" onClick={agregar}>Agregar</button>
    </div>
  );
}
