import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  products as initialProducts,
  flowerImages,
} from "../miniCatalogo/dataFlores";
import ProductCard from "../miniCatalogo/components/ProductCard";

export default function CatalogRoutes() {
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

  useEffect(() => {
    const updateProducts = () => {
      const saved = localStorage.getItem("nocturna-products");

      if (saved) {
        setProducts(JSON.parse(saved));
      }
    };

    window.addEventListener("storage", updateProducts);

    return () => {
      window.removeEventListener("storage", updateProducts);
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight">
          Catálogo de flores
        </h1>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/catalogo-rutas/${product.id}`}
                className="block"
              >
                <ProductCard product={product} showActions={false} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-muted-foreground">
            No hay flores para mostrar.
          </div>
        )}
      </section>
    </main>
  );
}
