
import { clients } from "./clients";

export const postService = {

  // GET: Obtener una publicación por ID
  async obtenerPosts(id = 1) {
    const respuesta = await clients.search.get(`/posts/${id}`);
    return [respuesta];
  },

  // LIST: Obtener todas las publicaciones
  listarPosts() {
    return clients.search.get("/posts");
  },

  // CREATE: Crear publicación
  crearPost(datos) {
    return clients.search.post("/posts", datos);
  },

  // UPDATE: Actualizar publicación
  actualizarPost(id, datos) {
    return clients.search.put(`/posts/${id}`, datos);
  },

  // DELETE: Eliminar publicación
  eliminarPost(id) {
    return clients.search.delete(`/posts/${id}`);
  },

};
