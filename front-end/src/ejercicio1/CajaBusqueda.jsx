export function CajaBusqueda({ valor, alCambiar }) {
  return (
    <div>
      <input
        id="cajaBusqueda"
        type="text"
        placeholder="Buscar producto por nombre"
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
      />
    </div>
  );
}
