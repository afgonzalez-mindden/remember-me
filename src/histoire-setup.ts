// src/histoire-setup.ts
import "./css/global.css"; // Ajusta según tu estructura real

import { defineSetupVue3 } from "@histoire/plugin-vue";
import SingleContainer from "@/components/UI/SingleContainer.vue";
import DefaultButton from "@/components/UI/DefaultButton.vue";

export const setupVue3 = defineSetupVue3(({ app, story, variant }) => {
  // Aquí registras tus componentes igual que en el main.js
  app.component("single-container", SingleContainer);
  app.component("default-button", DefaultButton);
});
