import { products } from "../dataFlores";

export function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <article key={product.id} className="group">
          <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-card">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs text-foreground backdrop-blur">
                {product.badge}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold">{product.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {product.scientificName}
              </p>
            </div>

            <p className="font-medium">
              ${product.price.toLocaleString("es-MX")} MXN
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
