import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    // La landing es de una sola ruta: un solo chunk evita cascadas de red.
    chunkSizeWarningLimit: 900,
  },
});
