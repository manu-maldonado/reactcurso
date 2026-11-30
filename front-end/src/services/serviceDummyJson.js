import { clients } from "./clients";

const normalize = (r, index) => ({
  // id: usa el del API o el url como fallback (url es único por resultado)
  id: r.id ?? r.url ?? `result-${index}`,
  firstName: r.firstName ?? "(sin nombre)",
  lastName: r.lastName ?? "(sin apellido)",
  age: r.age ?? 0,
  gender: r.gender ?? "unknown",
  image: r.image ?? null,
  role: r.role ?? "unknown",
});

const unpack = (res) => {
  if (Array.isArray(res)) return res;
  return res?.data ?? res?.results ?? res?.items ?? [];
};

export const serviceDummyJson = {
  async get(id) {
    const res = await clients.dummyJson.get("/users", {});
    return unpack(res.users).map(normalize);
  },
};
