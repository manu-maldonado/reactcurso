import { useEffect, useState } from "react";
export function ProductForm({ productAEditar, onSave, onCancel }) {
  let newProduct = {
    id: 0,
    nombre: "",
    precio: 0,
    stock: 0,
    categoria: "",
  };
  const [formData, setFormData] = useState(productAEditar || newProduct);

  //Si nosotros le pasamos un producto para edita, estariamos cargando sus datos en el estado de nuestro form local
  // useEffect(() => {
  //   if (productAEditar) {
  //     setFormData(productAEditar);
  //   } else {
  //     setFormData(newProduct);
  //   }
  // }, [productAEditar]);

  const handleChange = (evt) => {
    const { name, value, type, checked } = evt.target;

    setFormData((prevData) => ({
      // ... spread
      ...prevData,
      [name]: type == "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    onSave({
      ...formData,
      precio: +formData.precio,
      // stock: +formData.stock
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
      {/* <input type="radio" name="step" id="step2" className="msf-radio" />
        <input type="radio" name="step" id="step3" className="msf-radio" /> */}

      <div className="msf-wrap">
        {/* <div className="msf-progress">
            <span className="msf-step-label">1. Your Info</span>
            <span className="msf-step-label">2. Details</span>
            <span className="msf-step-label">3. Done</span>
          </div> */}

        <div className="msf-body">
          <div className="msf-panel msf-panel-1">
            <h3>Formulario de Productos</h3>
            <h3>{productAEditar ? "Editar Producto" : "Nuevo Producto"}</h3>

            <input
              type="text"
              name="id"
              placeholder="ID"
              readOnly="true"
              value={formData.id}
            />
            <input
              type="text"
              name="title"
              placeholder="Nombre del productos"
              onChange={handleChange}
              value={formData.title}
            />
            <input
              type="text"
              name="price"
              placeholder="Precio del producto"
              onChange={handleChange}
              value={formData.price}
            />
            <input
              type="text"
              s
              name="category"
              placeholder="Categoria"
              onChange={handleChange}
              value={formData.category}
            />
            <input
              type="text"
              name="descripcion"
              placeholder="Descripción"
              onChange={handleChange}
              value={formData.descripcion}
            />
            <input
              type="text"
              name="stock"
              placeholder="Stock"
              onChange={handleChange}
              value={formData.stock}
            />
            <div className="msf-actions">
              <button className="msf-btn">
                {productAEditar ? (
                  <label htmlFor="step">Actualizar</label>
                ) : (
                  <label htmlFor="step">Guardar</label>
                )}
              </button>
              <button type="button" className="msf-btn" onClick={onCancel}>
                Cancelar
              </button>
            </div>
          </div>

          <div className="msf-panel msf-panel-2">
            <h3>Details</h3>
            <input type="text" placeholder="Company (optional)" />
            <input type="tel" placeholder="Phone number" />
            <div className="msf-actions">
              <label htmlFor="step1" className="msf-btn msf-btn-back">
                ← Back
              </label>
            </div>
          </div>

          <div className="msf-panel msf-panel-3">
            <h3>All done!</h3>
            <p className="msf-success">
              ✓ Form submitted, zero JavaScript used!
            </p>
            <div className="msf-actions">
              <label htmlFor="step1" className="msf-btn">
                Start Over
              </label>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
