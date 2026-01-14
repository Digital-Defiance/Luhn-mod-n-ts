import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: "/luhn-mod-n-ts",
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
