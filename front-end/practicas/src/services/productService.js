const API_URL = "https://dummyjson.com";

export async function getProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
      throw new Error("Error al consultar productos");
    }

    const data = await response.json();

    return data.products.map((product) => ({
      id: product.id,
      nombre: product.title,
      precio: product.price,
      stock: product.stock,
      categoria: product.category,
      imagen: product.thumbnail,
      descripcion: product.description,
    }));
  } catch (error) {
    console.error("Error en productService:", error);
    throw error;
  }
}
