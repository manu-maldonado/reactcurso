
import { useState } from "react";
import { ProductItem } from "./ProductItem";

export function GetAllProducts({ products, onEdit, onRemove }) {

  const [isAsending, setIsAsending] = useState({
    order: true,
    key: ""
  });

  const sortedProducts = [...products].sort((a, b) => {
    return setPredicatedSort(
      a[isAsending.key],
      b[isAsending.key],
      isAsending.order
    );
  });

  function setPredicatedSort(a, b, order) {
    switch (typeof a) {
      case "number":
        return order ? a - b : b - a;

      case "string":
        return order
          ? a.localeCompare(b)
          : b.localeCompare(a);

      default:
        return 0;
    }
  }

  function cambiarOrden(key) {
    setIsAsending(prev => ({
      order: prev.key === key ? !prev.order : true,
      key: key
    }));
  }

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Editar</th>
            <th>Eliminar</th>

            <th onClick={() => cambiarOrden("nombre")}>
              Nombre
            </th>

            <th onClick={() => cambiarOrden("precio")}>
              Precio
            </th>

            <th onClick={() => cambiarOrden("stock")}>
              Stock
            </th>

            <th onClick={() => cambiarOrden("categoria")}>
              Categoría
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedProducts.length > 0 ? (
            sortedProducts.map((producto) => (
              <ProductItem
                key={producto.id}
                id={producto.id}
                producto={producto}
                onEdit={onEdit}
                onRemove={onRemove}
              />
            ))
          ) : (
            <tr>
              <td colSpan={6}>
                No se encontraron productos
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
