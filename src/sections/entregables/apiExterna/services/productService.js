import { apiFetch } from "./api";

const mapProduct = (product) => ({
  id: product.id,
  name: product.title,
  scientificName: product.brand || "Producto ornamental",
  category: product.category || "beauty",
  price: product.price,
  currency: "MXN",
  description: product.description,
  image: product.thumbnail,
  badge: null,
  featured: false,
  available: product.stock > 0,
});

// Convierte nuestro producto al formato de Dummy
const mapToApi = (product) => ({
  title: product.name,
  description: product.description,
  price: Number(product.price),
  brand: product.scientificName || "Producto ornamental",
  thumbnail: product.image || "https://dummyjson.com/image/400x300",
  category: "beauty",
  stock: product.available === false ? 0 : 10,
});

// GET
export async function getProducts() {
  const data = await apiFetch("/products?limit=0");

  return data.products.map(mapProduct);
}

// GET x id
export async function getProductById(id) {
  const data = await apiFetch(`/products/${id}`);

  return mapProduct(data);
}

// POST
export async function createProduct(product) {
  const data = await apiFetch("/products/add", {
    method: "POST",
    body: JSON.stringify(mapToApi(product)),
  });

  return mapProduct(data);
}

// PUT
export async function updateProduct(id, product) {
  const data = await apiFetch(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(mapToApi(product)),
  });

  return mapProduct(data);
}

// DELETE
export async function deleteProduct(id) {
  return apiFetch(`/products/${id}`, {
    method: "DELETE",
  });
}
