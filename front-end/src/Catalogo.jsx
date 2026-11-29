import { useEffect, useState } from "react";
import "./form.css";
import { ProductForm } from "./ProductForm";
import { GetAllProducts } from "./ProductList";
import { productService } from "./services/productService";

export function Catalogo() {
  //definir estado para productos, cargando
  const [productos, setProductos] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [busqueda, setBusqueda] = useState("");

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  //controlar si el formulario esta siendo abierto y si estamos editando o creando
  const [showForm, setShowForm] = useState(false);
  const [productSeleccionado, setproductSeleccionado] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const cargarProductos = async () => {
      try {
        setLoading(true);
        setError(null);

        const datos = await productService.listarProductos({
          signal: controller.signal
        });

        if (!controller.signal.aborted) {
          setProductos(datos);
        }

      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    cargarProductos();

    return () => controller.abort();
  }, []);

  //crud -create, read, update, delete
  const handlerSaveProduct = async (nuevoOActualizado) => {
    try {
      if (productSeleccionado) {

        // UPDATE: Actualizar producto mediante la API
        const actualizado = await productService.actualizarProducto(
          productSeleccionado.id,
          nuevoOActualizado
        );

        setProductos(prev =>
          prev.map(p =>
            p.id === productSeleccionado.id ? actualizado : p
          )
        );

        console.log("Producto actualizado:", actualizado);

      } else {

        // CREATE: Crear producto mediante la API
        const nuevo = await productService.crearProducto(
          nuevoOActualizado
        );

        setProductos(prev => [...prev, nuevo]);

        console.log("Producto creado:", nuevo);
      }

      setShowForm(false);
      setproductSeleccionado(null);

    } catch (error) {
      console.error("Error al guardar producto:", error);
      alert("No se pudo guardar el producto");
    }
  };

  const handlerRemoveProduct = async (id) => {
    try {

      const respuesta = await productService.eliminarProducto(id);

      setProductos(prev =>
        prev.filter(p => p.id !== id)
      );

      console.log("Producto eliminado:", respuesta);

    } catch (error) {
      console.error("Error al eliminar producto:", error);
      alert("No se pudo eliminar el producto");
    }
  };

  const handlerIniciarEdicion = (producto) => {    
    setproductSeleccionado(producto);
    setShowForm(true);
  }

  return (
    <>
      <div>
        <h2>Catálogo de productos</h2>

        <input
          type="text"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(evt) => setBusqueda(evt.target.value)}
        />

        {isLoading ? (
          <h4>Cargando...</h4>
        ) : error ? (
          <h4>Error: {error}</h4>
        ) : (
          <GetAllProducts
            products={productosFiltrados}
            onEdit={handlerIniciarEdicion}
            onRemove={handlerRemoveProduct}
          />
        )}

        <div className="mag-btns">
          <button
            onClick={() => {
              setproductSeleccionado(null)
              setShowForm(true)
            }}
            className="mag-btn mag-btn-primary"
          >
            Agregar Producto
          </button>
          {/* <button onClick={()=> setCanHandleForm(false)} class="mag-btn mag-btn-ghost">Eliminar Producto</button> */}
        </div>

        {showForm ? (
          <ProductForm
            key = {productSeleccionado ? productSeleccionado.id: ''}
            productAEditar={productSeleccionado}
            onSave={handlerSaveProduct}
            onCancel={()=>{
              setShowForm(false)
              setproductSeleccionado(null)
            }}
          />
        ) : (
          ""
        )}
      </div>
    </>
  );
}
