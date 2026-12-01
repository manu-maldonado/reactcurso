import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductosAPI } from "./ProductosAPI";
import { getProducts } from "./services/productService";

vi.mock("./services/productService", () => ({
  getProducts: vi.fn(),
}));

const productos = [
  ...Array.from({ length: 9 }, (_, index) => ({
    id: index + 1,
    nombre: `Producto ${index + 1}`,
    precio: (index + 1) * 100,
    stock: 10,
    categoria: index < 5 ? "tecnologia" : "hogar",
    imagen: `https://example.com/producto${index + 1}.jpg`,
    descripcion: `Descripción del producto ${index + 1}`,
  })),
];

describe("ProductosAPI", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getProducts.mockResolvedValue(productos);
  });

  it("debe mostrar el mensaje de carga", () => {
    getProducts.mockReturnValue(new Promise(() => {}));

    render(<ProductosAPI />);

    expect(screen.getByText("Cargando productos...")).toBeInTheDocument();
  });

  it("debe mostrar los productos después de cargarlos", async () => {
    render(<ProductosAPI />);

    expect(await screen.findByText("Producto 1")).toBeInTheDocument();
    expect(screen.getByText("Producto 2")).toBeInTheDocument();
  });

  it("debe mostrar un mensaje cuando ocurre un error", async () => {
    getProducts.mockRejectedValue(new Error("Error de conexión"));

    render(<ProductosAPI />);

    expect(
      await screen.findByText("Error: Error de conexión")
    ).toBeInTheDocument();
  });

  it("debe filtrar los productos por categoría", async () => {
    const user = userEvent.setup();

    render(<ProductosAPI />);

    await screen.findByText("Producto 1");

    await user.selectOptions(
      screen.getByLabelText(/Filtrar por categor/i),
      "hogar"
    );

    expect(screen.getByText("Producto 6")).toBeInTheDocument();
    expect(screen.queryByText("Producto 1")).not.toBeInTheDocument();
  });

  it("debe ordenar los productos de mayor a menor precio", async () => {
    const user = userEvent.setup();

    render(<ProductosAPI />);

    await screen.findByText("Producto 1");

    await user.selectOptions(
      screen.getByLabelText("Ordenar por precio:"),
      "mayor"
    );

    const tarjetas = document.querySelectorAll(".product-card");

    expect(tarjetas[0]).toHaveTextContent("Producto 9");
  });

  it("debe abrir el detalle de un producto", async () => {
    const user = userEvent.setup();

    render(<ProductosAPI />);

    await user.click(await screen.findByText("Producto 1"));

    expect(
      screen.getByText("Descripción del producto 1")
    ).toBeInTheDocument();
  });

  it("debe mostrar la segunda página de productos", async () => {
    const user = userEvent.setup();

    render(<ProductosAPI />);

    await screen.findByText("Producto 1");

    expect(screen.getByText("Página 1 de 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Siguiente/i }));

    expect(screen.getByText("Página 2 de 2")).toBeInTheDocument();
    expect(screen.getByText("Producto 9")).toBeInTheDocument();
    expect(screen.queryByText("Producto 1")).not.toBeInTheDocument();
  });


  it("debe regresar al catálogo desde el detalle del producto", async () => {
    const user = userEvent.setup();

    render(<ProductosAPI />);

    // Esperar a que carguen los productos
    await user.click(await screen.findByText("Producto 1"));

    // Comprobar que se abrió el detalle
    expect(
      await screen.findByText(/Descripci.n del producto 1/i)
    ).toBeInTheDocument();

    // Regresar al catálogo
    await user.click(
      screen.getByRole("button", { name: /Regresar al cat/i })
    );

    // Comprobar que volvió al catálogo
    expect(
      screen.getByText(/P.gina 1 de 2/i)
    ).toBeInTheDocument();

    expect(screen.getByText("Producto 1")).toBeInTheDocument();
  });

  it("debe regresar a la página anterior", async () => {
    const user = userEvent.setup();

    render(<ProductosAPI />);

    await screen.findByText("Producto 1");

    await user.click(screen.getByRole("button", { name: /Siguiente/i }));

    expect(screen.getByText("Página 2 de 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Anterior/i }));

    expect(screen.getByText("Página 1 de 2")).toBeInTheDocument();
    expect(screen.getByText("Producto 1")).toBeInTheDocument();
  });

  it("debe deshabilitar la paginación cuando hay menos de 8 productos", async () => {
  const user = userEvent.setup();

  getProducts.mockResolvedValue(productos.slice(0, 5));

  render(<ProductosAPI />);

  await screen.findByText("Producto 1");

  expect(screen.getByText("Página 1 de 1")).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /Siguiente/i })
  ).toBeDisabled();

  expect(
    screen.getByRole("button", { name: /Anterior/i })
  ).toBeDisabled();
});

it("debe mostrar una página cuando no hay productos", async () => {
  getProducts.mockResolvedValue([]);

  render(<ProductosAPI />);

  expect(
    await screen.findByText("Página 1 de 1")
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /Siguiente/i })
  ).toBeDisabled();

  expect(
    screen.getByRole("button", { name: /Anterior/i })
  ).toBeDisabled();
});

});
