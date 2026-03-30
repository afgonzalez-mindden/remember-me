import { createApp } from "vue";
import App from "./App.vue";
const app = createApp(App);

// Componentes globales
import SingleContainer from "./components/UI/SingleContainer.vue";
app.component("single-container", SingleContainer);

app.mount("#app");
