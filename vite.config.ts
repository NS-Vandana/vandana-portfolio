import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  server: { host: true, allowedHosts: true },   build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-gsap": ["gsap"],
        },
      },
    },
  },
  plugins: [react()], base: "./" });
