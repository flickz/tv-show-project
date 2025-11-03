import { ref } from "vue";
import { vi } from "vitest";

export const mockRouterReplace = vi.fn();
export const mockRouterPush = vi.fn();
export const mockGoBack = vi.fn();

export const mockRoute = ref<any>({ query: {}, params: {} });

const mockUseRouter = {
  replace: mockRouterReplace,
  push: mockRouterPush,
  back: mockGoBack,
};

vi.mock("vue-router", async () => {
  const actual = await vi.importActual("vue-router");
  return {
    ...actual,
    useRoute: () => mockRoute.value,
    useRouter: () => mockUseRouter,
  };
});

/**
 * Resets the state of all router mocks.
 * Call this in `beforeEach` or `afterEach` of your tests.
 */
export const resetRouterMocks = () => {
  mockRouterReplace.mockClear();
  mockRouterPush.mockClear();
  mockGoBack.mockClear();
  mockRoute.value = { query: {}, params: {} };
};
