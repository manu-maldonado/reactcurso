import { Pencil, Trash2 } from "lucide-react";

export default function ProductCard({
  product,
  onEdit,
  onDelete,
  showActions = true,
}) {
  return (
    <article className="group relative aspect-4/5 overflow-hidden rounded-2xl border border-border shadow-lg transition duration-300 hover:-translate-y-1 hover:border-primary/60">
      <img
        src={product.image}
        alt={product.name}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-black/10" />

      {product.badge && (
        <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">
          {product.badge}
        </span>
      )}

      <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
        ${Number(product.price).toLocaleString("es-MX")} MXN
      </span>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-white">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">
            {product.name}
          </h3>

          <p className="mt-1 text-xs italic text-white/70">
            {product.scientificName}
          </p>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-white/80">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-xs capitalize text-white/80">
            {product.category}
          </span>

          {showActions && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onEdit(product)}
                title="Editar producto"
                className="rounded-lg border border-white/20 bg-black/40 p-2 text-white backdrop-blur-md transition hover:border-primary hover:bg-primary"
              >
                <Pencil size={16} />
              </button>

              <button
                type="button"
                onClick={() => onDelete(product.id)}
                title="Eliminar producto"
                className="rounded-lg border border-white/20 bg-black/40 p-2 text-white backdrop-blur-md transition hover:border-red-500 hover:bg-red-500"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
