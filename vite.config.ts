import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl";

/**
 * npm run dev        → http://localhost:5173  (kamera jalan di komputer: localhost dianggap aman)
 * npm run dev:https  → https://<IP-komputer>:5173 (kamera jalan juga dari HP lewat Wi-Fi yang sama;
 *                      sertifikat self-signed → klik "Lanjutkan/Advanced → Proceed" sekali)
 */
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === "https" ? [basicSsl()] : [])],
  server: { port: 5173, host: true },
}));
