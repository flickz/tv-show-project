import { createApp } from "vue";
import { createI18n } from "vue-i18n";
import { QueryClient, VueQueryPlugin } from "@tanstack/vue-query";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";
import { locales } from "./locales";

import "./style.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

const i18n = createI18n({
  locale: "en",
  messages: locales,
  fallbackLocale: "en",
});

const pinia = createPinia();

const app = createApp(App);
app.use(router);
app.use(i18n);
app.use(pinia);
app.use(VueQueryPlugin, { queryClient });
app.mount("#app");
