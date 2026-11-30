import { useState } from "react";
import "../ejercicio1/ejercicio1.css";
import { useAsync } from "../hooks/useAsync";
import { ErrorPanel } from "../components/ErrorPanel";
import { productoService } from "../services/productoService";
import { CajaBusqueda } from "../ejercicio1/CajaBusqueda.jsx";
import { ListaPerfumes } from "../ejercicio1/ListaPerfumes.jsx";

export function Ejercicio3() {
  const [busqueda, setBusqueda] = useState("");
  const { data, loading, error, recargar } = useAsync(
    (signal) => productoService.listar(signal),
    [],
  );

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <ErrorPanel error={error} onRetry={recargar} />;
  if (!data) return <p>Sin resultados.</p>;

  const perfumesFiltrados = data.filter((perfume) =>
    perfume.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <section className="ej1">
      <h2>Ejercicio 3</h2>
      <h3>Catálogo desde DummyJSON</h3>
      <CajaBusqueda valor={busqueda} alCambiar={setBusqueda} />
      <ListaPerfumes perfumes={perfumesFiltrados} />
    </section>
  );
}
