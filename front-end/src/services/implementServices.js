import { clients } from "./clients";

const normalize = (r, index) => ({
  // id: usa el del API o el url como fallback (url es único por resultado)
  id: r.id ?? r.url ?? `result-${index}`,
  title: r.title ?? "(sin título)",
  url: r.url ?? "",
  snippet: r.snippet ?? "",
  ogImage: r.og_image ?? null,
  engine: r.engine ?? "unknown",
  body: r.body ?? "",
  userId: r.userId ?? 1,
});

const unpack = (res) => {
  if (Array.isArray(res)) return res;
  return res?.data ?? res?.results ?? res?.items ?? [];
};

export const implementServices = {
  async get(id) {
    const res = await clients.jsonplaceholder.get(`/posts/${id}`, {});
    return res;
  },

  async list(id, signal) {
    const res = await clients.jsonplaceholder.get("/posts", {});
    return unpack(res).map(normalize);
  },

  async create(body, signal) {
    const res = await clients.jsonplaceholder.post("/posts", body, { signal });
    return normalize(res);
  },

  async update(id, body, signal) {
    const res = await clients.jsonplaceholder.put(`/posts/${id}`, body, {
      signal,
    });
    return normalize(res);
  },

  async delete(id) {
    const res = await clients.jsonplaceholder.delete(`/posts/${id}`, {});
    return unpack(res);
  },
};
