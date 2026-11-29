import { clients } from "./clients";

const normalize = (r, index) => ({});

const responseUnpack = (res) => {
  return res ?? {};
};

export const placeHolderServices = {
  async get(id, signal) {
    const res = await clients.jsonplaceholder.get(`/posts/${id}`, {});
    return res;
  },
};
