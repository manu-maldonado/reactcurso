import { useState } from "react";
import "./ejercicio1.css";
import { perfumesEjemplo } from "./perfumesEjemplo.js";
import { CajaBusqueda } from "./CajaBusqueda.jsx";
import { ListaPerfumes } from "./ListaPerfumes.jsx";
import { FormularioPerfume } from "./FormularioPerfume.jsx";

export function Ejercicio1() {
  const [perfumes, setPerfumes] = useState([...perfumesEjemplo]);
  const [busqueda, setBusqueda] = useState("");

  const perfumesFiltrados = perfumes.filter((perfume) =>
    perfume.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const agregarPerfume = (perfumeNuevo) => {
    const listaIds = perfumes.map((perfume) => perfume.id);
    const idNuevo = listaIds.length > 0 ? Math.max(...listaIds) + 1 : 1;
    setPerfumes([...perfumes, { ...perfumeNuevo, id: idNuevo }]);
  };

  return (
    <section className="ej1">
      <h2>Ejercicio 1</h2>
      <h3>Mini catálogo de perfumes</h3>
      <CajaBusqueda valor={busqueda} alCambiar={setBusqueda} />
      <ListaPerfumes perfumes={perfumesFiltrados} />
      <FormularioPerfume alGuardar={agregarPerfume} />
    </section>
  );
}
