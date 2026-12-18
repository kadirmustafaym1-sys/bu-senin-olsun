import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
  server: {
    port: 5173,
    host: "0.0.0.0",
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("leaflet")) return "leaflet";
            if (id.includes("framer-motion")) return "motion";
            if (id.includes("@zxing")) return "zxing";
            if (id.includes("qrcode")) return "qr";
            if (id.includes("lucide-react")) return "icons";
            if (id.includes("react-router")) return "router";
            if (id.includes("react")) return "react";
            return "vendor";
          }
        },
      },
    },
  },
});
