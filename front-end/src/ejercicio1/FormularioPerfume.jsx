import { useState } from "react";

const formularioVacio = { nombre: "", precio: "", stock: "", categoria: "" };

export function FormularioPerfume({ alGuardar }) {
  const [datos, setDatos] = useState(formularioVacio);
  const [mensajeError, setMensajeError] = useState("");

  const cambiarCampo = (evento) => {
    const { name, value } = evento.target;
    setDatos((datosAnteriores) => ({
      ...datosAnteriores,
      [name]: value,
    }));
  };

  const enviarFormulario = (evento) => {
    evento.preventDefault();

    if (datos.nombre.trim() === "" || datos.categoria.trim() === "") {
      setMensajeError("El nombre y la categoría son obligatorios.");
      return;
    }
    if (datos.precio === "" || Number(datos.precio) <= 0) {
      setMensajeError("El precio debe ser mayor que 0.");
      return;
    }
    if (datos.stock === "" || Number(datos.stock) < 0) {
      setMensajeError("El stock no puede ser negativo.");
      return;
    }
    if (!Number.isInteger(Number(datos.stock))) {
      setMensajeError("El stock debe ser un número entero.");
      return;
    }

    alGuardar({
      nombre: datos.nombre.trim(),
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      categoria: datos.categoria.trim(),
    });

    setMensajeError("");
    setDatos(formularioVacio);
  };

  return (
    <form onSubmit={enviarFormulario} noValidate>
      <h3>Agregar perfume</h3>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={datos.nombre}
        onChange={cambiarCampo}
      />
      <input
        type="number"
        name="precio"
        placeholder="Precio"
        min="0"
        step="any"
        value={datos.precio}
        onChange={cambiarCampo}
      />
      <input
        type="number"
        name="stock"
        placeholder="Stock"
        min="0"
        value={datos.stock}
        onChange={cambiarCampo}
      />
      <input
        type="text"
        name="categoria"
        placeholder="Categoría"
        value={datos.categoria}
        onChange={cambiarCampo}
      />

      {mensajeError && <p className="ej1-error">{mensajeError}</p>}

      <button type="submit">Agregar</button>
    </form>
  );
}
