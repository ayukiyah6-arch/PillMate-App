import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Konfigurasi khusus untuk membuat pratinjau satu-file (preview/pillmate-preview.html).
 * Bukan build produksi — produksi tetap pakai vite.config.ts (chunk terpisah = cache lebih baik).
 */
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist-preview",
    rollupOptions: {
      output: { inlineDynamicImports: true, manualChunks: undefined },
    },
  },
});