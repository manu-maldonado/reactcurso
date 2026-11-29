import { ItemPerfume } from "./ItemPerfume.jsx";

export function ListaPerfumes({ perfumes }) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Categoría</th>
        </tr>
      </thead>
      <tbody>
        {perfumes.length > 0 ? (
          perfumes.map((perfume) => (
            <ItemPerfume key={perfume.id} perfume={perfume} />
          ))
        ) : (
          <tr>
            <td colSpan="5">No se encontraron perfumes</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
