import { useParams } from 'react-router-dom';
import { useAsync } from './hooks/useAsync';
import { ErrorPanel } from './components/ErrorPanel';
import { postService } from './services/postService';

export function DetallePlaceHolder () {  
    const {id} = useParams();

    const { data, loading, error, recargar} = useAsync(
        (signal) => postService.obtener(id, signal), 
        [id],
    );

    if (loading) return <p>Cargando...</p>;
    if (error) return <ErrorPanel error={error} onRetry={recargar} />;
    if (!data) return <p>No se encontró la publicación.</p>;

    return (
        <div>
            <h2>{data.title}</h2>
            <p>Publicación #{data.id} · Usuario #{data.userId}</p>
            <p>{data.body}</p>
        </div>
    );
}
