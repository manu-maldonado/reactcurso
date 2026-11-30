import { clients } from "./clients";

const normalizar = (producto) => ({
  id: producto.id,
  nombre: producto.title,
  precio: producto.price,
  stock: producto.stock,
  categoria: producto.category,
});

export const productoService = {
  async listar(signal) {
    const respuesta = await clients.dummyjson.get("/products/category/fragrances", { signal });
    return respuesta.products.map(normalizar);
  },
};
