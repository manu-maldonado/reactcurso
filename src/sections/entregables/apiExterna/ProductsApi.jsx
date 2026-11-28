import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./services/productService";

import ProductCard from "../miniCatalogo/components/ProductCard";
import ProductForm from "../miniCatalogo/components/ProductForm";

export default function ProductsApi() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);

  // Consultar productos de DummyJSON
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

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

  const handleSave = async (formData) => {
    try {
      setSaving(true);
      setError("");

      if (editingProduct) {
        const updatedProduct = await updateProduct(editingProduct.id, {
          ...editingProduct,
          ...formData,
        });

        setProducts((current) =>
          current.map((product) =>
            product.id === editingProduct.id
              ? {
                  ...product,
                  ...updatedProduct,
                  ...formData,
                }
              : product
          )
        );
      } else {
        const newProduct = await createProduct({
          ...formData,
          category: "beauty",
          badge: null,
          image: "https://dummyjson.com/image/400x300",
          available: true,
        });

        setProducts((current) => [newProduct, ...current]);
      }

      closeForm();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");

      await deleteProduct(id);

      setProducts((current) => current.filter((product) => product.id !== id));
    } catch (error) {
      setError(error.message);
    }
  };

  // Buscar productos
  const filteredProducts = products.filter((product) => {
    const query = search.toLowerCase();

    return (
      product.name?.toLowerCase().includes(query) ||
      product.category?.toLowerCase().includes(query) ||
      product.scientificName?.toLowerCase().includes(query)
    );
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-3xl font-semibold tracking-tight">
            Productos API
          </h1>

          <button
            type="button"
            onClick={openCreateForm}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white transition hover:bg-primary/90"
          >
            <Plus size={18} />
            Agregar producto
          </button>
        </div>

        <div className="mb-8 max-w-sm">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4">
            <Search size={18} className="text-muted-foreground" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar productos..."
              className="w-full border-0 bg-transparent px-0 focus:ring-0"
            />
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-16 text-center text-muted-foreground">
            Cargando productos...
          </div>
        ) : filteredProducts.length > 0 ? (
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
            No hay productos para mostrar.
          </div>
        )}
      </section>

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
