import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";

import { products as initialProducts, flowerImages } from "./dataFlores";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";

export default function MiniCatalog() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("nocturna-products");

      if (saved) return JSON.parse(saved);
    } catch (error) {
      console.error("Error loading products:", error);
    }

    return initialProducts.map((product, index) => ({
      ...product,
      image: flowerImages[index % flowerImages.length],
    }));
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("nocturna-products", JSON.stringify(products));
  }, [products]);

  const openCreateForm = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleSave = (formData) => {
    if (editingProduct) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...formData }
            : product
        )
      );
    } else {
      const availableImages = flowerImages.filter(
        (image) => !products.some((product) => product.image === image)
      );

      const imagePool = availableImages.length ? availableImages : flowerImages;

      const randomImage =
        imagePool[Math.floor(Math.random() * imagePool.length)];

      const newProduct = {
        ...formData,
        id: crypto.randomUUID(),
        image: randomImage,
        currency: "MXN",
        featured: false,
        available: true,
      };

      setProducts((current) => [newProduct, ...current]);
    }

    closeForm();
  };

  const handleDelete = (id) => {
    setProducts((current) => current.filter((product) => product.id !== id));
  };

  const filteredProducts = products.filter((product) => {
    const query = search.toLowerCase();

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.scientificName?.toLowerCase().includes(query)
    );
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-10">
        {/* Título y botón */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-3xl font-semibold tracking-tight">
            Catálogo de flores
          </h1>

          <button
            type="button"
            onClick={openCreateForm}
            className="gap-2 bg-primary text-white hover:bg-primary/90"
          >
            <Plus size={18} />
            Agregar flor
          </button>
        </div>

        {/* Buscador */}
        <div className="mb-8 max-w-sm">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4">
            <Search size={18} className="text-muted-foreground" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar flores..."
              className="w-full border-0 bg-transparent px-0 focus:ring-0"
            />
          </div>
        </div>

        {/* Productos */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={openEditForm}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-muted-foreground">
            No hay flores para mostrar.
          </div>
        )}
      </section>

      {/* Formulario */}
      {isFormOpen && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}
    </main>
  );
}
