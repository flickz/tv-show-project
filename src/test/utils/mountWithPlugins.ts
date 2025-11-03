import { mount, MountingOptions } from "@vue/test-utils";
import { createI18n } from "vue-i18n";
import { createRouter, createWebHistory } from "vue-router";
import { Component } from "vue";
import { createTestingPinia } from "@pinia/testing";

const i18n = createI18n({
  legacy: false,
  locale: "en",
  fallbackWarn: false,
  missingWarn: false,
  missing: (_, key) => key,
});

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: { template: "<div></div>" } },
    {
      path: "/search",
      name: "Search",
      component: { template: "<div></div>" },
    },
    {
      path: "/show/:id",
      name: "ShowDetails",
      component: { template: "<div></div>" },
    },
  ],
});

export function mountWithPlugins<T extends Component>(
  component: T,
  options: MountingOptions<any> = {}
) {
  const defaultPlugins = [i18n, router, createTestingPinia()];

  const mergedOptions = {
    ...options,
    global: {
      ...options.global,
      plugins: [...defaultPlugins, ...(options.global?.plugins || [])],
    },
  };

  return mount(component, mergedOptions as any);
}
