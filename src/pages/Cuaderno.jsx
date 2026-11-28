import { useState } from "react";
import { SearchProduct } from "../sections/SearchProduct.jsx";
import { allProducts } from "../mock/productoMock.js";
import { Calculator } from "../sections/Calculator.jsx";
import { Catalogo } from "../sections/Catalogo.jsx";
import { UseEffectCleanup } from "../sections/UseEffectCleanUp.jsx";
import { UseEffectVariebles } from "../sections/UseEffectVariables.jsx";
import { SearchTermBox } from "../sections/SearchTermBox.jsx";
import { PostViewer } from "../JSONPlaceholder/PostViewer.jsx";

export function Cuaderno() {
  const [count, setCount] = useState(0);
  const [saludo, setSaludo] = useState("Hola desconocido");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Cuaderno de Karla :)))
        </h1>
      </header>

      <section className="space-y-4 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="text-2xl font-bold">Mis entregables</h2>

        <div className="flex flex-wrap gap-4">
          <a
            href="/mini-catalogo"
            className="rounded-lg bg-primary px-5 py-2.5 text-primary-foreground transition hover:opacity-90"
          >
            Mini Catálogo
          </a>

          <a
            href="/catalogo-rutas"
            className="rounded-lg bg-primary px-5 py-2.5 text-primary-foreground transition hover:opacity-90"
          >
            Catalogo con Rutas
          </a>

          <a
            href="/productos-api"
            className="rounded-lg bg-primary px-5 py-2.5 text-primary-foreground transition hover:opacity-90"
          >
            API Externa
          </a>
        </div>
      </section>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-foreground">
          Call Api search
        </h3>
        <SearchTermBox />
      </div>

      <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-card-foreground">
          JSONPlaceholder
        </h2>
        <PostViewer />
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-card-foreground">
          Productos
        </h2>
        <SearchProduct allProducts={allProducts} />
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
          <UseEffectVariebles />
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
          <UseEffectCleanup />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-card-foreground">
          Catálogo
        </h2>
        <Catalogo allProducts={allProducts} />
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-card-foreground">
          Contador
        </h2>

        <p className="mb-5 text-4xl font-bold text-primary">{count}</p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="rounded-lg bg-primary px-4 py-2 text-primary-foreground transition hover:opacity-90"
          >
            + Incrementar
          </button>

          <button
            type="button"
            onClick={() => setCount((c) => c - 1)}
            className="rounded-lg border border-input bg-background px-4 py-2 text-foreground transition hover:bg-accent"
          >
            - Decrementar
          </button>

          <button
            type="button"
            onClick={() => setCount(0)}
            className="rounded-lg border border-input bg-background px-4 py-2 text-foreground transition hover:bg-accent"
          >
            Reset
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-card-foreground">
          Saludo
        </h2>

        <input
          type="text"
          value={saludo}
          onChange={(evt) => setSaludo(evt.target.value)}
          placeholder="Escribe tu saludo..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
        />

        <h4 className="mt-4 text-lg font-medium text-primary">{saludo}</h4>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-card-foreground">
          Calculadora
        </h2>
        <Calculator />
      </section>
    </div>
  );
}

export default Cuaderno;
