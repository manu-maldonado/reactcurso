export function ItemPerfume({ perfume }) {
  return (
    <tr>
      <td>{perfume.id}</td>
      <td>{perfume.nombre}</td>
      <td>${perfume.precio}</td>
      <td>{perfume.stock === 0 ? "Agotado" : perfume.stock}</td>
      <td>{perfume.categoria}</td>
    </tr>
  );
}
