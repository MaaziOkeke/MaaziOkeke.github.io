import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // IMPORTANT: Change this when deploying to GitHub Pages!
  // For Netlify: leave as "/"
  // For GitHub Pages: change to "/your-repo-name/"
  // Example: base: "/academic-portfolio/"
  base: "./",
  build: {
    outDir: "dist",
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    hmr: {
      port: 3000,
    },
  },
});
