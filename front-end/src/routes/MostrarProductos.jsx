import { useAsync } from "../hooks/useAsync";
import { serviceDummyJson } from "../services/serviceDummyJson";
import { ErrorPanel } from "../components/ErrorPanel";

export function MostrarProductos() {
  const { data, loading, error, recargar } = useAsync(
    (signal) => serviceDummyJson.get(signal),
    [],
  );

  if (loading) return <p>Buscando usuarios...</p>;
  if (error) return <ErrorPanel error={error} onRetry={recargar} />;
  if (!data?.length) return <p>No hay usuarios para mostrar.</p>;

  return (
    <div>
      <h1>Mostrando Usuarios de DummyJson</h1>
      <table className="mag-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Edad</th>
            <th>Género</th>
            <th>Imagen</th>
            <th>Rol</th>
          </tr>
        </thead>
        <tbody>
          {data.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.firstName}</td>
              <td>{usuario.lastName}</td>
              <td>{usuario.age}</td>
              <td>{usuario.gender}</td>
              <td>
                {usuario.image ? (
                  <img
                    src={usuario.image}
                    alt={`${usuario.firstName} ${usuario.lastName}`}
                    width="48"
                    height="48"
                  />
                ) : (
                  "Sin imagen"
                )}
              </td>
              <td>{usuario.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
