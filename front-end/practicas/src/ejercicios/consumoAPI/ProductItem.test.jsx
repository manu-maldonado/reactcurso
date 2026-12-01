import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductItem } from "../../ProductItem";

describe("ProductItem", () => {
  const producto = {
    id: 1,
    nombre: "Laptop Lenovo",
    precio: 15000,
    stock: 10,
    categoria: "Tecnología",
  };

  it("debe mostrar la información del producto", () => {
    render(
      <table>
        <tbody>
          <ProductItem
            id={producto.id}
            producto={producto}
            onEdit={vi.fn()}
            onRemove={vi.fn()}
            onView={vi.fn()}
          />
        </tbody>
      </table>
    );

    expect(screen.getByText("Laptop Lenovo")).toBeInTheDocument();
    expect(screen.getByText("15000")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("Tecnología")).toBeInTheDocument();
  });

  it("debe ejecutar la función de editar", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    render(
      <table>
        <tbody>
          <ProductItem
            id={producto.id}
            producto={producto}
            onEdit={onEdit}
            onRemove={vi.fn()}
            onView={vi.fn()}
          />
        </tbody>
      </table>
    );

    await user.click(
      screen.getByRole("img", { name: "Editar Laptop Lenovo" })
    );

    expect(onEdit).toHaveBeenCalledWith(producto);
  });

  it("debe ejecutar la función de eliminar cuando se confirma", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();

    vi.spyOn(window, "confirm").mockReturnValue(true);

    render(
      <table>
        <tbody>
          <ProductItem
            id={producto.id}
            producto={producto}
            onEdit={vi.fn()}
            onRemove={onRemove}
            onView={vi.fn()}
          />
        </tbody>
      </table>
    );

    await user.click(
      screen.getByRole("button", {
        name: "Eliminar Laptop Lenovo",
      })
    );

    expect(window.confirm).toHaveBeenCalled();
    expect(onRemove).toHaveBeenCalledWith(1);
  });

  it("debe mostrar los detalles del producto al seleccionarlo", async () => {
    const user = userEvent.setup();
    const onView = vi.fn();

    render(
      <table>
        <tbody>
          <ProductItem
            id={producto.id}
            producto={producto}
            onEdit={vi.fn()}
            onRemove={vi.fn()}
            onView={onView}
          />
        </tbody>
      </table>
    );

    await user.click(
      screen.getByRole("button", { name: "Laptop Lenovo" })
    );

    expect(onView).toHaveBeenCalledWith(producto);
  });


it("no debe eliminar el producto cuando se cancela la confirmación", async () => {
  const producto = {
    id: 1,
    nombre: "Laptop",
    precio: 15000,
    stock: 5,
    categoria: "tecnologia",
  };

  const onRemove = vi.fn();

  vi.spyOn(window, "confirm").mockReturnValue(false);

  render(
    <table>
      <tbody>
        <ProductItem
          id={producto.id}
          producto={producto}
          onEdit={vi.fn()}
          onRemove={onRemove}
          onView={vi.fn()}
        />
      </tbody>
    </table>
  );

  await userEvent.click(
    screen.getByRole("button", { name: /Eliminar Laptop/i })
  );

  expect(window.confirm).toHaveBeenCalled();
  expect(onRemove).not.toHaveBeenCalled();
});

});
