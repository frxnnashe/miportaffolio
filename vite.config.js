import { realpathSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = realpathSync(process.cwd());
process.chdir(root);

export default defineConfig({
  root,
  plugins: [react()],
});
