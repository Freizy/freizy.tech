import { cp } from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const copyStaysImages = {
  name: "copy-stays-images",
  apply: "build" as const,
  async closeBundle() {
    await cp(
      path.resolve(__dirname, "images"),
      path.resolve(__dirname, "dist/images"),
      { recursive: true },
    );
  },
};

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [react(), tailwindcss(), copyStaysImages],
  build: {
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, "index.template.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
