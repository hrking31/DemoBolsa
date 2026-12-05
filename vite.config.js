import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
// El servidor de desarrollo solo escucha en este computador. Para probar
// desde el celular en la misma red, usar temporalmente: npm run dev -- --host
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // La versión nueva no recarga sola: la app ofrece «Actualizar».
      registerType: "prompt",
      // El registro lo hace la app (UpdateNotice), sin scripts en línea (CSP).
      injectRegister: false,
      manifest: {
        id: "/",
        name: "Demo Bolsa",
        short_name: "Demo Bolsa",
        description: "Cotizaciones de acciones de EE. UU., en un vistazo.",
        lang: "es",
        start_url: "/",
        scope: "/",
        display: "standalone",
        // El fondo oscuro de la app: pantalla de inicio y barras de Android.
        background_color: "#0b1220",
        theme_color: "#0b1220",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          // Con margen, para que Android pueda recortarlo en círculo o gota.
          { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,ico,webmanifest}"],
        // og-image.png solo la piden las redes al compartir el enlace.
        globIgnores: ["**/og-image.png"],
      },
    }),
  ],
  // Sin límite, las pruebas abren un proceso por hilo y pueden agotar la memoria.
  test: { maxWorkers: 3 },
});
