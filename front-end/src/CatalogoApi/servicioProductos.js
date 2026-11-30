import { HttpClient } from "../HttpClient";

const clienteDummy = new HttpClient("https://dummyjson.com");

function traducirProducto(producto) {
  return {
    id: String(producto.id),
    nombre: producto.title,
    precio: producto.price,
    stock: producto.stock,
    categoria: producto.category,
  };
}

export async function obtenerProductos(senal) {
  const respuesta = await clienteDummy.get("/products?limit=10", { signal: senal });
  return respuesta.products.map(traducirProducto);
}
