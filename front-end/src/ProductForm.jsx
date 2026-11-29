
import { useState } from "react";

export function ProductForm({ productAEditar, onSave, onCancel }) {

  const newProduct = {
    id: 0,
    nombre: "",
    precio: 0,
    stock: 0,
    categoria: "",
  };

  const [formData, setFormData] = useState(
    productAEditar || newProduct
  );

  // Actualizar los valores del formulario
  const handleChange = (evt) => {
    const { name, value } = evt.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Validar y enviar los datos del producto
  const handleSubmit = (evt) => {
    evt.preventDefault();

    if (!formData.nombre.trim() || !formData.categoria.trim()) {
      alert("El nombre y la categoría son obligatorios");
      return;
    }

    onSave({
      ...formData,
      nombre: formData.nombre.trim(),
      precio: Number(formData.precio),
      stock: Number(formData.stock),
      categoria: formData.categoria.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="radio"
        name="step"
        id="step1"
        className="msf-radio"
        defaultChecked
      />

      <div className="msf-wrap">
        <div className="msf-body">
          <div className="msf-panel msf-panel-1">

            <h3>
              {productAEditar ? "Editar Producto" : "Nuevo Producto"}
            </h3>

            <input
              type="text"
              name="id"
              placeholder="ID"
              readOnly={true}
              value={formData.id}
            />

            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              onChange={handleChange}
              value={formData.nombre}
              required
            />

            <input
              type="number"
              name="precio"
              placeholder="Precio"
              min="0"
              step="0.01"
              onChange={handleChange}
              value={formData.precio}
              required
            />

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              min="0"
              step="1"
              onChange={handleChange}
              value={formData.stock}
              required
            />

            <input
              type="text"
              name="categoria"
              placeholder="Categoría"
              onChange={handleChange}
              value={formData.categoria}
              required
            />

            <div className="msf-actions">

              <button type="submit" className="msf-btn">
                {productAEditar ? "Actualizar" : "Guardar"}
              </button>

              <button type="button" onClick={onCancel}>
                Cancelar
              </button>

            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
