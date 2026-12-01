import { useState } from "react";
import { ProductItem } from "./ProductItem";
import { SearchBox } from "./SearchBox";

export function GetAllProducts({ products, onEdit, onRemove }) {
  const [sort, setSort] = useState({ order: "asc", key: "" });

  function handleSort(key) {
    setSort((current) => ({
      key,
      order:
        current.key === key
          ? current.order === "asc"
            ? "desc"
            : "asc"
          : "asc",
    }));
  }

  function compareValues(a, b) {
    if (typeof a === "number" && typeof b === "number") {
      return a - b;
    }

    return String(a ?? "").localeCompare(String(b ?? ""), "es", {
      sensitivity: "base",
      numeric: true,
    });
  }

  const sortedProducts = sort.key
    ? [...products].sort((a, b) => {
        const result = compareValues(a[sort.key], b[sort.key]);
        return sort.order === "asc" ? result : -result;
      })
    : [...products];
  // {products} --- props

    const [search, setSearch] = useState("")

//       const BuscarProduct = products.find((product) =>
//         product.nombre.toLowerCase().includes(name.toLowerCase())
// );

    const BuscarProducts = products.filter((product) =>
        product.nombre.toLowerCase().includes(search.toLowerCase())
);

const [objAsc, setAscending] = useState({ order: true, key: ""});
const sorterProducts = BuscarProducts.sort((a, b) => {
    return setPredicatedSort(a[objAsc.key], b[objAsc.key], objAsc.order);
});

 function setPredicatedSort(a, b, order) {
    console.log(order, a, b)
    switch (a) {
      case typeof a == "number":
        // order - default asc
        if (order) {
          return a - b;
        } else {
          return b - a;
        }        
      case typeof a == "string":        
       if (order) {
          return a.localeCompare(b)
        } else {
          return b.localeCompare(a)
        }
      case typeof a == "boolean":
        //to-do will implement it
        return;
    }
  }

  return (
    <div>
        <SearchBox value = {search} onInputChange = {setSearch} />
      <table>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Categoria</th>
        </tr>
        {products.map((producto) => (
          <ProductItem id={producto.id} producto={producto} /> // { id: 323123 , producto:{ name:"dasdas"}}
        ))}
      </table>      
    </div>
  );
}

// export function GetAllProductByid({productos ,producto}){
//     return ()
// }