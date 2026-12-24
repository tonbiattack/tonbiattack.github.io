import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "client/index.html"),
        en: path.resolve(import.meta.dirname, "client/en/index.html"),
        zh: path.resolve(import.meta.dirname, "client/zh/index.html"),
      },
    },
  },
  server: {
    port: 3000,
    strictPort: false,
    host: true,
  },
});
