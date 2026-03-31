/// <reference types="./global.d.ts" />

import { createApp } from "vue";
import App from "./App.vue";
const app = createApp(App);

// Componentes globales
import SingleContainer from "./components/UI/SingleContainer.vue";
import DefaultButton from "./components/UI/DefaultButton.vue";
app.component("single-container", SingleContainer);
app.component("default-button", DefaultButton);

app.mount("#app");
