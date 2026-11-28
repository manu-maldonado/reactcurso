import { useEffect, useState } from "react";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Consultar productos
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Crear
  const addProduct = async (product) => {
    const newProduct = await createProduct(product);

    setProducts((current) => [newProduct, ...current]);

    return newProduct;
  };

  // Actualizar
  const editProduct = async (id, product) => {
    const updatedProduct = await updateProduct(id, product);

    setProducts((current) =>
      current.map((item) => (item.id === Number(id) ? updatedProduct : item))
    );

    return updatedProduct;
  };

  // Eliminar
  const removeProduct = async (id) => {
    await deleteProduct(id);

    setProducts((current) => current.filter((item) => item.id !== Number(id)));
  };

  return {
    products,
    loading,
    error,
    fetchProducts,
    addProduct,
    editProduct,
    removeProduct,
  };
}
