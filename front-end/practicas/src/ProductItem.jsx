import EditButton from "./assets/edit-note.svg";
import DeleteButton from "./assets/delete-icon.svg";

export function ProductItem({
  id,
  producto,
  onEdit,
  onRemove,
  onView,
}) {
  return (
    <tr id={id}>
      <td>
        <img
          src={EditButton}
          alt={`Editar ${producto.nombre}`}
          onClick={() => onEdit(producto)}
          width={32}
          height={32}
          style={{
            background: "white",
            border: "none",
            cursor: "pointer",
          }}
        />
      </td>

      <td>
        <button
          type="button"
          aria-label={`Eliminar ${producto.nombre}`}
          onClick={() => {
            if (
              window.confirm(
                `¿Está seguro de eliminar "${producto.nombre}"?`
              )
            ) {
              onRemove(id);
            }
          }}
          style={{
            background: "white",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <img src={DeleteButton} width={32} height={32} alt="" />
        </button>
      </td>

      <td>
        <button
          type="button"
          onClick={() => onView(producto)}
          style={{
            background: "none",
            border: "none",
            color: "#8b5cf6",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          {producto.nombre}
        </button>
      </td>

      <td>{producto.precio}</td>
      <td>{producto.stock}</td>
      <td>{producto.categoria}</td>
    </tr>
  );
}
