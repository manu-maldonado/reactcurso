import { useState } from "react";
import { ProductItem } from "./ProductItem";
import { SearchBox } from "./SearchBox";

export function GetAllProducts({ products, onEdit, onRemove, onView }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({
    key: "",
    order: "asc",
  });

  function handleSort(key) {
    setSort((current) => ({
      key,
      order:
        current.key === key && current.order === "asc"
          ? "desc"
          : "asc",
    }));
  }

  const filteredProducts = products.filter((product) =>
    product.nombre.toLowerCase().includes(search.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (!sort.key) return 0;

    const valueA = a[sort.key];
    const valueB = b[sort.key];

    const result =
      typeof valueA === "number"
        ? valueA - valueB
        : String(valueA ?? "").localeCompare(
            String(valueB ?? ""),
            "es",
            { numeric: true }
          );

    return sort.order === "asc" ? result : -result;
  });

  return (
    <div>
      <SearchBox
        value={search}
        onInputChange={setSearch}
      />

      <table>
        <thead>
          <tr>
            <th>Editar</th>
            <th>Eliminar</th>
            <th onClick={() => handleSort("nombre")}>Nombre ↕</th>
            <th onClick={() => handleSort("precio")}>Precio ↕</th>
            <th onClick={() => handleSort("stock")}>Stock ↕</th>
            <th onClick={() => handleSort("categoria")}>Categoría ↕</th>
          </tr>
        </thead>

        <tbody>
          {sortedProducts.map((producto) => (
            <ProductItem
              key={producto.id}
              id={producto.id}
              producto={producto}
              onEdit={onEdit}
              onRemove={onRemove}
              onView={onView}
            />
          ))}
        </tbody>
      </table>

      {sortedProducts.length === 0 && (
        <p>No se encontraron productos.</p>
      )}
    </div>
  );
}
