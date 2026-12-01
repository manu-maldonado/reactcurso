const API_URL = "https://dummyjson.com";

// Función general para realizar peticiones HTTP
async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(
            `Error HTTP: ${response.status}`
        );
    }

    return await response.json();
}

// Obtener todos los productos
export async function getProducts() {
    const data = await request(`${API_URL}/products`);

    return data;
}

// Obtener un producto por ID
export async function getProductById(id) {
    return await request(`${API_URL}/products/${id}`);
}

// Buscar productos por nombre
export async function searchProducts(query) {
    const url = `${API_URL}/products/search?q=${encodeURIComponent(query)}`;

    return await request(url);
}
