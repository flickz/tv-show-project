import { defineComponent } from "vue";
import { VueQueryPlugin, QueryClient } from "@tanstack/vue-query";
import { mount } from "@vue/test-utils";
import { createTestingPinia } from "@pinia/testing";

export function renderComposable<T extends object>(composable: () => T) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  const Component = defineComponent({
    setup() {
      const result = composable();
      return { result };
    },
    template: "<div></div>",
  });

  const wrapper = mount(Component, {
    global: {
      plugins: [[VueQueryPlugin, { queryClient }], createTestingPinia()],
    },
  });

  return {
    result: wrapper.vm.result,
    wrapper,
    queryClient,
  };
}
