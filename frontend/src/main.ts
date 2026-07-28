import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

import PrimeVue from "primevue/config";
import Aura from "@primevue/themes/aura";

import ToastService from "primevue/toastservice";
import ConfirmationService from "primevue/confirmationservice";

import "primeicons/primeicons.css";
import "./style.css";

const app = createApp(App);

// ======================================
// Pinia
// ======================================

app.use(createPinia());

// ======================================
// PrimeVue
// ======================================

app.use(PrimeVue, {

    theme: {

        preset: Aura

    }

});

// ======================================
// PrimeVue Services
// ======================================

app.use(ToastService);

app.use(ConfirmationService);

// ======================================
// Router
// ======================================

app.use(router);

// ======================================
// Inicialização
// ======================================

app.mount("#app");