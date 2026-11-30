import EditButton from "./assets/edit-note.svg"
import DeleteButton from "./assets/delete-icon.svg"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

export function ProductItem({ id, producto, onEdit, onRemove }) {
  return (
    <>             
      <tr id={id} >
        <td><img src={EditButton}  onClick={()=> onEdit(producto)} width={32} height={32} style={{ background: 'white', border: 'none', cursor: 'pointer' }}></img></td>
        <td><img src={DeleteButton}  onClick={()=> { onRemove(id)}} width={32} height={32} style={{ background: 'white', border: 'none', cursor: 'pointer' }}></img></td>
        {/* <button onClick={()=> onCallbackClick(true)} class="mag-btn mag-btn-sky">Actualizar Producto</button> */}
        <td>{producto.id}</td>
        <td>{producto.title}</td>
        <td>{producto.category}</td>
        <td>{producto.price}</td>
        <td>{producto.descripcion}</td>
        <td>{producto.stock}</td>
        <td><Link to={`/detalles/${producto.id}`}>Ver Detalles</Link></td>
      </tr>
    </>
  );
}
