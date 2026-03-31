// histoire.config.ts
import { defineConfig } from "histoire";
import { HstVue } from "@histoire/plugin-vue";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [HstVue()],
  vite: {
    plugins: [
      vue(), // <--- ESTO es lo que le falta a Histoire para entender los archivos .vue
    ],
    resolve: {
      alias: {
        // Si usas el alias @ en tus componentes, Histoire también lo necesita aquí
        "@": "/src",
      },
    },
  },
  setupFile: "./src/histoire-setup.ts",
});
