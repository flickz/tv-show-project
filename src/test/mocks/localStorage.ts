import { vi } from "vitest";

export function setupLocalStorageMock() {
  let store: Record<string, string> = {};

  vi.spyOn(Storage.prototype, "getItem").mockImplementation(
    (key) => store[key] || null
  );
  vi.spyOn(Storage.prototype, "setItem").mockImplementation((key, value) => {
    store[key] = value;
  });
  vi.spyOn(Storage.prototype, "removeItem").mockImplementation((key) => {
    delete store[key];
  });
  vi.spyOn(Storage.prototype, "clear").mockImplementation(() => {
    store = {};
  });

  // Expose the store for direct manipulation in tests if needed
  return {
    getStore: () => store,
    clearStore: () => {
      store = {};
    },
  };
}
