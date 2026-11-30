import { useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./services/authProvider.jsx";
import { useAuth } from "./services/useAuth.js";
import { LoginForm } from "./loginForm.jsx";
import { ProtectedRoute } from "./protectedRoute.jsx";
import { PaginaInicio } from "./PaginaInicio.jsx";
import { Ejercicio1 } from "./ejercicio1/Ejercicio1.jsx";
import { CatalogoRutas } from "./ejercicio2/CatalogoRutas.jsx";
import { DetallePerfume } from "./ejercicio2/DetallePerfume.jsx";
import { Ejercicio3 } from "./ejercicio3/Ejercicio3.jsx";
import { PaginaNoEncontrada } from "./PaginaNoEncontrada.jsx";

function AppShell() {
  const { user, status, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  if (status === "loading") {
    return (
      <main className="session-screen" aria-live="polite">
        <span className="loader" aria-hidden="true" />
        <p>Verificando sesión...</p>
      </main>
    );
  }

  if (status !== "authenticated") return <LoginForm />;

  async function handleLogout() {
    await logout();
  }

  return (
    <div className="app-shell">
      <input
        className="menu-toggle"
        type="checkbox"
        id="menu-toggle"
        checked={menuOpen}
        onChange={(evt) => setMenuOpen(evt.target.checked)}
      />

      <header className="topbar">
        <div className="brand-wrap">
          <label
            className="sandwich"
            htmlFor="menu-toggle"
            aria-label="Abrir menú"
          >
            <span />
            <span />
            <span />
          </label>
          <Link className="brand" to="/">
            ReactCurso
          </Link>
        </div>

        <div className="topbar-user">
          <span className="avatar" aria-hidden="true">
            {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
          </span>
          <span className="user-name">{user?.name || user?.email}</span>
          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Salir
          </button>
        </div>
      </header>

      <nav className="side-menu" aria-label="Navegación principal">
        <div className="side-menu-inner">
          <span className="menu-label">Explorar</span>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <span aria-hidden="true"></span> Inicio
          </Link>

          <span className="menu-label">Ejercicios</span>
          <Link to="/ejercicio-1" onClick={() => setMenuOpen(false)}>
            <span aria-hidden="true"></span> Ejercicio 1
          </Link>
          <Link to="/ejercicio-2" onClick={() => setMenuOpen(false)}>
            <span aria-hidden="true"></span> Ejercicio 2
          </Link>
          <Link to="/ejercicio-3" onClick={() => setMenuOpen(false)}>
            <span aria-hidden="true"></span> Ejercicio 3
          </Link>
        </div>
      </nav>

      <label
        className="menu-backdrop"
        htmlFor="menu-toggle"
        aria-hidden="true"
      />

      <main className="app-content">
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <PaginaInicio />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route
            path="/ejercicio-1"
            element={
              <ProtectedRoute>
                <Ejercicio1 />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ejercicio-2"
            element={
              <ProtectedRoute>
                <CatalogoRutas />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ejercicio-2/perfume/:id"
            element={
              <ProtectedRoute>
                <DetallePerfume />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ejercicio-3"
            element={
              <ProtectedRoute>
                <Ejercicio3 />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
