import { clients } from "./clients";

export const postService = {
  create(post, signal) {
    return clients.jsonplaceholder.post("/posts", post, { signal });
  },

  getAll(signal) {
    return clients.jsonplaceholder.get("/posts", { signal });
  },

  filterByUser(userId, signal) {
    const query = new URLSearchParams({ userId: String(userId) });
    return clients.jsonplaceholder.get(`/posts?${query}`, { signal });
  },

  obtener(id, signal) {
    return clients.jsonplaceholder.get(`/posts/${id}`, { signal });
  },

  update(id, post, signal) {
    return clients.jsonplaceholder.put(`/posts/${id}`, post, { signal });
  },

  eliminar(id, signal) {
    return clients.jsonplaceholder.delete(`/posts/${id}`, { signal });
  },
};
