import { describe, it, expect, vi, afterEach } from "vitest";
import { getProducts } from "./productService";

describe("productService", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("debe consultar y transformar correctamente los productos", async () => {
    const respuestaAPI = {
      products: [
        {
          id: 1,
          title: "Laptop Lenovo",
          price: 15000,
          stock: 10,
          category: "laptops",
          thumbnail: "laptop.jpg",
          description: "Laptop para trabajo",
        },
      ],
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(respuestaAPI),
      })
    );

    const resultado = await getProducts();

    expect(fetch).toHaveBeenCalledWith(
      "https://dummyjson.com/products"
    );

    expect(resultado).toEqual([
      {
        id: 1,
        nombre: "Laptop Lenovo",
        precio: 15000,
        stock: 10,
        categoria: "laptops",
        imagen: "laptop.jpg",
        descripcion: "Laptop para trabajo",
      },
    ]);
  });

  it("debe generar un error cuando la API responde incorrectamente", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
      })
    );

    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(getProducts()).rejects.toThrow(
      "Error al consultar productos"
    );

    expect(errorLog).toHaveBeenCalled();
  });

  it("debe propagar los errores de conexión", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Error de conexión"))
    );

    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(getProducts()).rejects.toThrow("Error de conexión");

    expect(errorLog).toHaveBeenCalled();
  });
});
