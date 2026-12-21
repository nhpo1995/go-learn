import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
export default defineConfig({
  base: "./",
  server: { fs: { allow: [".", "../phases/projects", "../phases/knowledge"] } },
  plugins: [react(), viteSingleFile()],
});
