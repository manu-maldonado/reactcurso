import { useState, useEffect } from "react";
import "./UseEffectCargaAsincrona.css";

function UseEffectCargaAsincrona() {

    const [datos, setDatos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [intento, setIntento] = useState(0);

    useEffect(() => {

        let cancelado = false;

        setCargando(true);
        setError(null);
        setDatos([]);

        console.log("Iniciando carga de datos...");

        const temporizador = setTimeout(() => {

            if (cancelado) return;

            // Simular un error del servidor
            const ocurreError = Math.random() < 0.3;

            if (ocurreError) {

                setError("Error al cargar la información.");

            } else {

                setDatos([
                    { id: 1, nombre: "Producto 1" },
                    { id: 2, nombre: "Producto 2" },
                    { id: 3, nombre: "Producto 3" }
                ]);

            }

            setCargando(false);

            console.log("Carga finalizada.");

        }, 2000);

        // Función cleanup
        return () => {

            cancelado = true;
            clearTimeout(temporizador);

            console.log("Limpieza del efecto.");

        };

    }, [intento]);

    return (
        <div className="carga-container">
            <h2>Carga asíncrona simulada</h2>

            {cargando && (
                <div>
                    <p>⏳ Cargando información...</p>
                    <div className="spinner"></div>
                </div>
            )}

            {error && (
                <div>
                    <p className="mensaje-error">{error}</p>

                    <button onClick={() => setIntento(i => i + 1)}>
                        Reintentar
                    </button>
                </div>
            )}

            {!cargando && !error && (
                <div>
                    <h3>Información cargada:</h3>

                    {datos.map(producto => (
                        <p key={producto.id}>
                            {producto.nombre}
                        </p>
                    ))}

                    <button onClick={() => setIntento(i => i + 1)}>
                        Recargar datos
                    </button>
                </div>
            )}
        </div>
    );
}

export default UseEffectCargaAsincrona;
