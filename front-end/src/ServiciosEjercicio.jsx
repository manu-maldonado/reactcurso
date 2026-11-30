import "./form.css";

import { useState } from "react";
import { implementServices } from "./services/implementServices";

export function ServiciosEjercicio() {
  const [metodoSeleccionado, setMetodoSeleccionado] = useState("get");
  const [getData, setGetData] = useState(null);
  const [list, setList] = useState([]);
  const [createData, setCreateData] = useState(null);
  const [updateData, setUpdateData] = useState(null);
  const [deleteData, setDeleteData] = useState(null);

  const metodoGet = async () => {
    setMetodoSeleccionado("get");
    const res = await implementServices.get(
      Math.floor(Math.random() * 100) + 1,
    );
    setGetData(res);
  };

  const metodoList = async () => {
    setMetodoSeleccionado("list");
    const res = await implementServices.list();
    setList(Array.isArray(res) ? res.slice(0, 20) : []);
  };

  const metodoCreate = async () => {
    setMetodoSeleccionado("create");
    const res = await implementServices.create({
      title: "Creando un nuevo post",
      body: "se crea un nuevo post",
      userId: 1,
    });
    setCreateData(res);
  };

  const metodoUpdate = async () => {
    setMetodoSeleccionado("update");
    const res = await implementServices.update(
      Math.floor(Math.random() * 100) + 1,
      {
        title: "Se actualiza un post",
        body: "Se actualizo un nuevo post",
        userId: 1,
      },
    );
    setUpdateData(res);
  };

  const metodoDelete = async () => {
    setMetodoSeleccionado("delete");
    const res = await implementServices.delete(
      Math.floor(Math.random() * 100) + 1,
    );
    setDeleteData(res);
  };

  const vistaMostrada = () => {
    if (metodoSeleccionado === "get") {
      return getData ? (
        <article>
          <h3>Titulo: {getData.title}</h3>
          <p>Identificador: {getData.id}</p>
          <p>{getData.body}</p>
        </article>
      ) : (
        <p>Seleccione un metodo para mostrar</p>
      );
    }

    if (metodoSeleccionado === "list") {
      return (
        <ul>
          {list.map((item) => (
            <li key={item.id}>
              <p>
                <strong>{item.id}</strong>{" "}
              </p>
              <p>Titulo: {item.title}</p>
            </li>
          ))}
        </ul>
      );
    }

    if (metodoSeleccionado === "create") {
      return createData ? (
        <article>
          <h3>Titulo: {createData.title}</h3>
          <p>Identificador: {createData.id}</p>
          <p>UserID: {createData.userId}</p>
          <p>{createData.body}</p>
        </article>
      ) : (
        <p>'Esperando la respuesta del servidor'</p>
      );
    }

    if (metodoSeleccionado === "update") {
      return updateData ? (
        <article>
          <h3>Titulo: {updateData.title}</h3>
          <p>Identificador: {updateData.id}</p>
          <p>UserID: {updateData.userId}</p>
          <p>{updateData.body}</p>
        </article>
      ) : (
        <p>'Terminando de actualizar'</p>
      );
    }

    if (metodoSeleccionado === "delete") {
      return deleteData ? (
        <article>
          <h3>Objeto Eliminado {deleteData}</h3>
        </article>
      ) : (
        <p>'Se eliminara el post seleccionado'</p>
      );
    }
  };

  return (
    <section>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button
          className="mag-btn mag-btn-primary"
          type="button"
          onClick={metodoGet}
        >
          Get
        </button>
        <button
          type="button"
          className="mag-btn mag-btn-primary"
          onClick={metodoList}
        >
          List
        </button>
        <button
          type="button"
          className="mag-btn mag-btn-primary"
          onClick={metodoCreate}
        >
          Create
        </button>
        <button
          type="button"
          className="mag-btn mag-btn-primary"
          onClick={metodoUpdate}
        >
          Update
        </button>
        <button
          type="button"
          className="mag-btn mag-btn-primary"
          onClick={metodoDelete}
        >
          Delete
        </button>
      </div>

      <hr />
      <h1>Muestra de servicios</h1>
      <br />
      {vistaMostrada()}
    </section>
  );
}
