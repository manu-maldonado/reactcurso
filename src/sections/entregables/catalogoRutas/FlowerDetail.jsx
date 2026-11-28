import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import {
  products as initialProducts,
  flowerImages,
} from "../miniCatalogo/dataFlores";

export default function FlowerDetail() {
  const { id } = useParams();

  let products = initialProducts;

  try {
    const saved = localStorage.getItem("nocturna-products");

    if (saved) {
      products = JSON.parse(saved);
    } else {
      products = initialProducts.map((product, index) => ({
        ...product,
        image: flowerImages[index % flowerImages.length],
      }));
    }
  } catch (error) {
    console.error("Error loading products:", error);
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return <Navigate to="/catalogo-rutas" replace />;
  }

  const productImage =
    product.image ||
    flowerImages[
      initialProducts.findIndex((item) => item.id === product.id) %
        flowerImages.length
    ];

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/catalogo-rutas"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft size={18} />
          Volver al catálogo
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={productImage}
              alt={product.name}
              className="h-full min-h-80 w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-sm capitalize text-primary">
              {product.category}
            </span>

            <h1 className="mt-3 text-4xl font-semibold">{product.name}</h1>

            <p className="mt-2 text-sm italic text-muted-foreground">
              {product.scientificName}
            </p>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <p className="mt-8 text-2xl font-semibold">
              ${Number(product.price).toLocaleString("es-MX")} MXN
            </p>

            {product.badge && (
              <span className="mt-4 w-fit rounded-full bg-primary/20 px-3 py-1 text-sm text-primary">
                {product.badge}
              </span>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
