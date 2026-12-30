import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served at the root of https://simplesheep03.github.io (repo named SimpleSheep03.github.io).
// If you deploy to a project repo instead (e.g. /portfolio/), set base: "/portfolio/".
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: { outDir: "dist", sourcemap: false },
});
