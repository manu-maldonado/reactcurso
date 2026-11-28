import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = {
  name: "",
  scientificName: "",
  price: "",
  description: "",
};

export default function ProductForm({ product, onSave, onClose }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    setForm(
      product
        ? {
            name: product.name || "",
            scientificName: product.scientificName || "",
            price: product.price ?? "",
            description: product.description || "",
          }
        : initialForm
    );
  }, [product]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...form,
      price: Number(form.price),
    });
  };

  const inputClass =
    "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="mt-2 text-2xl font-semibold">
              {product ? "Editar producto" : "Nuevo producto"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-secondary p-2"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm">Nombre</label>
            <input
              className={inputClass}
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ej. Velvet Orchid"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Nombre científico</label>
            <input
              className={inputClass}
              name="scientificName"
              value={form.scientificName}
              onChange={handleChange}
              placeholder="Ej. Phalaenopsis"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm">Precio (MXN)</label>
              <input
                className={inputClass}
                type="number"
                name="price"
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="650"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm">Descripción</label>
            <textarea
              className={inputClass}
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Describe este producto..."
              required
            />
          </div>

          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-border bg-secondary"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="flex-1 bg-primary text-white hover:bg-primary/90"
            >
              {product ? "Guardar cambios" : "Crear producto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
