import { useState } from "react";
import { ErrorPanel } from "./components/ErrorPanel";
import { useAsync } from "./hooks/useAsync";
import { postService } from "./services/postService";

export function PostCreate() {
  const [formData, setFormData] = useState({ title: "", body: "", userId: 1 });
  const [createdPost, setCreatedPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: name === "userId" ? Number(value) : value,
    }));
    setCreatedPost(null);
    setError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setCreatedPost(null);

    try {
      const post = await postService.create(formData);
      setCreatedPost(post);
      setFormData({ title: "", body: "", userId: 1 });
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-labelledby="create-post-title">
      <h2 id="create-post-title">Crear publicación</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Título
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Contenido
          <textarea
            name="body"
            value={formData.body}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          ID de usuario
          <input
            type="number"
            name="userId"
            min="1"
            value={formData.userId}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Creando..." : "Crear publicación"}
        </button>
      </form>
      {error && <ErrorPanel error={error} />}
      {createdPost && (
        <p role="status">
          Creada la publicación #{createdPost.id}: {createdPost.title}
        </p>
      )}
    </section>
  );
}

export function PostDetail({ postId = 1 }) {
  const { data: post, loading, error, recargar } = useAsync(
    (signal) => postService.obtener(postId, signal),
    [postId]
  );

  if (loading) return <p role="status">Cargando publicación...</p>;
  if (error) return <ErrorPanel error={error} onRetry={recargar} />;
  if (!post) return <p>No se encontró la publicación.</p>;

  return (
    <article aria-labelledby="post-title">
      <h2 id="post-title">{post.title}</h2>
      <p>Publicación #{post.id} · Usuario #{post.userId}</p>
      <p style={{ whiteSpace: "pre-line" }}>{post.body}</p>
    </article>
  );
}

export function PostUpdate({ postId = 1 }) {
  const {
    data: post,
    loading: loadingPost,
    error: loadError,
    recargar,
  } = useAsync(
    (signal) => postService.obtener(postId, signal),
    [postId]
  );
  const [formData, setFormData] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [updatedPost, setUpdatedPost] = useState(null);
  const [updateError, setUpdateError] = useState(null);

  const values = formData?.id === post?.id ? formData : post;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...(previous?.id === post.id ? previous : post),
      [name]: name === "userId" ? Number(value) : value,
    }));
    setUpdatedPost(null);
    setUpdateError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setUpdating(true);
    setUpdateError(null);
    setUpdatedPost(null);

    try {
      const result = await postService.update(postId, values);
      setUpdatedPost(result);
    } catch (requestError) {
      setUpdateError(requestError);
    } finally {
      setUpdating(false);
    }
  };

  if (loadingPost) return <p role="status">Cargando publicación...</p>;
  if (loadError) return <ErrorPanel error={loadError} onRetry={recargar} />;
  if (!values) return <p>No se encontró la publicación.</p>;

  return (
    <section aria-labelledby="update-post-title">
      <h2 id="update-post-title">Actualizar publicación #{postId}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Título
          <input
            name="title"
            value={values.title}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Contenido
          <textarea
            name="body"
            value={values.body}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          ID de usuario
          <input
            type="number"
            name="userId"
            min="1"
            value={values.userId}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit" disabled={updating}>
          {updating ? "Actualizando..." : "Actualizar publicación"}
        </button>
      </form>
      {updateError && <ErrorPanel error={updateError} />}
      {updatedPost && (
        <p role="status">
          Actualizada la publicación #{updatedPost.id}: {updatedPost.title}
        </p>
      )}
    </section>
  );
}

export function PostDelete({ postId = 1 }) {
  const [id, setId] = useState(postId);
  const [deleting, setDeleting] = useState(false);
  const [deletedId, setDeletedId] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setDeleting(true);
    setDeletedId(null);
    setError(null);

    try {
      await postService.eliminar(id);
      setDeletedId(id);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section aria-labelledby="delete-post-title">
      <h2 id="delete-post-title">Eliminar publicación</h2>
      <form onSubmit={handleSubmit}>
        <label>
          ID de publicación
          <input
            type="number"
            min="1"
            value={id}
            onChange={(event) => {
              setId(Number(event.target.value));
              setDeletedId(null);
              setError(null);
            }}
            required
          />
        </label>
        <button type="submit" disabled={deleting}>
          {deleting ? "Eliminando..." : "Eliminar publicación"}
        </button>
      </form>
      {error && <ErrorPanel error={error} />}
      {deletedId !== null && (
        <p role="status">
          Solicitud DELETE completada para la publicación #{deletedId}. La API no
          devolvió contenido.
        </p>
      )}
    </section>
  );
}

export function PostList() {
  const { data: posts, loading, error, recargar } = useAsync(
    (signal) => postService.getAll(signal),
    []
  );

  if (loading) return <p role="status">Cargando publicaciones...</p>;
  if (error) return <ErrorPanel error={error} onRetry={recargar} />;
  if (!posts?.length) return <p>No hay publicaciones.</p>;

  return (
    <section aria-labelledby="posts-title">
      <h2 id="posts-title">Publicaciones</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <article>
              <h3>{post.title}</h3>
              <p>Publicación #{post.id} · Usuario #{post.userId}</p>
              <p style={{ whiteSpace: "pre-line" }}>{post.body}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PostFilter({ initialUserId = 1 }) {
  const [userId, setUserId] = useState(initialUserId);
  const [selectedUserId, setSelectedUserId] = useState(initialUserId);
  const { data: posts, loading, error, recargar } = useAsync(
    (signal) => postService.filterByUser(selectedUserId, signal),
    [selectedUserId]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    setSelectedUserId(userId);
  };

  return (
    <section aria-labelledby="filter-posts-title">
      <h2 id="filter-posts-title">Filtrar publicaciones por usuario</h2>
      <form onSubmit={handleSubmit}>
        <label>
          ID de usuario
          <input
            type="number"
            min="1"
            value={userId}
            onChange={(event) => setUserId(Number(event.target.value))}
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          Filtrar
        </button>
      </form>

      {loading && <p role="status">Cargando publicaciones...</p>}
      {error && <ErrorPanel error={error} onRetry={recargar} />}
      {!loading && !error && !posts?.length && (
        <p>No hay publicaciones para el usuario #{selectedUserId}.</p>
      )}
      {!loading && !error && posts?.length > 0 && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <article>
                <h3>{post.title}</h3>
                <p>Publicación #{post.id} · Usuario #{post.userId}</p>
                <p style={{ whiteSpace: "pre-line" }}>{post.body}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
