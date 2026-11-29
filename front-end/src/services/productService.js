import { clients } from "./clients";

// Convertir datos de DummyJSON a nuestro catálogo
function adaptarProducto(producto) {
  return {
    id: producto.id,
    nombre: producto.title,
    precio: producto.price,
    stock: producto.stock,
    categoria: producto.category
  };
}

// Convertir datos de nuestro catálogo a DummyJSON
function prepararProducto(producto) {
  return {
    title: producto.nombre,
    price: Number(producto.precio),
    stock: Number(producto.stock),
    category: producto.categoria
  };
}

export const productService = {

  // GET: Obtener producto por ID
  async obtenerProducto(id, options) {
    const respuesta = await clients.products.get(
      `/products/${id}`,
      options
    );

    return adaptarProducto(respuesta);
  },

  // LIST: Obtener productos
  async listarProductos(options) {
    const respuesta = await clients.products.get(
      "/products",
      options
    );

    return respuesta.products.map(adaptarProducto);
  },

  // CREATE: Agregar producto
  async crearProducto(producto) {
    const respuesta = await clients.products.post(
      "/products/add",
      prepararProducto(producto)
    );

    return adaptarProducto(respuesta);
  },

  // UPDATE: Actualizar producto
  async actualizarProducto(id, producto) {
    const respuesta = await clients.products.put(
      `/products/${id}`,
      prepararProducto(producto)
    );

    return adaptarProducto(respuesta);
  },

  // DELETE: Eliminar producto
  async eliminarProducto(id) {
    return clients.products.delete(`/products/${id}`);
  }

};