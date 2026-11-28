import { BrowserRouter, Route, Routes, Link, NavLink } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import { Home } from "./pages/Home.jsx";
import { DetallePlaceHolder } from "./pages/DetallePlaceHoldeer.jsx";
import { Cuaderno } from "./pages/Cuaderno.jsx";
import MiniCatalog from "./sections/entregables/miniCatalogo/MiniCatalogo.jsx";
import CatalogRoutes from "./sections/entregables/catalogoRutas/CatalogRoutes.jsx";
import FlowerDetail from "./sections/entregables/catalogoRutas/FlowerDetail.jsx";
import ProductsApi from "./sections/entregables/apiExterna/ProductsApi.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cuaderno" element={<Cuaderno />} />
        <Route path="/mini-catalogo" element={<MiniCatalog />} />
        <Route path="/catalogo-rutas" element={<CatalogRoutes />} />
        <Route path="/catalogo-rutas/:id" element={<FlowerDetail />} />
        <Route path="/productos-api" element={<ProductsApi />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
