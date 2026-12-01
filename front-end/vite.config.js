import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],

  test: {
    environment: "jsdom",
    setupFiles: ["./practicas/src/test/setup.js"],
    include: ["practicas/src/**/*.{test,spec}.{js,jsx}"],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: [
        "practicas/src/ProductItem.jsx",
        "practicas/src/ProductosAPI.jsx",
        "practicas/src/services/productService.js",
      ],
      exclude: [
        "practicas/src/main.jsx",
        "practicas/src/test/**",
	      "practicas/src/services/ProductosAPI.jsx",
      ],
    },
  },
});
