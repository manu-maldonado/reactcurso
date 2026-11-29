import { HttpClient } from "../HttpClient";

/**
 * Registro central de clientes HTTP.
 * Un cliente por microservicio.
 */
export const clients = {
  elcris: new HttpClient(
    import.meta.env.VITE_API_URL_ELCRIS ?? "/api"
  ),

  search: new HttpClient(
    import.meta.env.VITE_API_JSONPLACEHOLDER ?? "/api"
  ),

  auth: new HttpClient(
    import.meta.env.VITE_API_AUTH ?? "/api"
  ),

  products: new HttpClient(
    import.meta.env.VITE_API_DUMMYJSON ?? "https://dummyjson.com"
  )
};