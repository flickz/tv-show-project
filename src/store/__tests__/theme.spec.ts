import { setActivePinia, createPinia } from "pinia";
import { nextTick } from "vue";

import { useThemeStore } from "@/store/theme";
import type { Theme } from "@/shared/types/theme";
import { setupLocalStorageMock } from "@/test/mocks/localStorage";

const THEME_STORAGE_KEY = "tv-show-project-theme";

describe("Store: theme", () => {
  let clearStore: () => void;

  beforeEach(() => {
    setActivePinia(createPinia());
    const localStorageMock = setupLocalStorageMock();
    clearStore = localStorageMock.clearStore;

    // Mock documentElement
    vi.spyOn(document.documentElement, "setAttribute").mockImplementation(
      () => {}
    );
    vi.spyOn(document.documentElement.classList, "toggle").mockImplementation(
      () => true
    );
  });

  const setMatchMedia = (matches: boolean) => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: query === "(prefers-color-scheme: dark)" ? matches : !matches,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  };

  it("initializes with default values", () => {
    const themeStore = useThemeStore();
    expect(themeStore.theme).toBe("dark");
    expect(themeStore.isDark).toBe(true);
    expect(themeStore.isLight).toBe(false);
  });

  it("toggles theme", async () => {
    const themeStore = useThemeStore();
    expect(themeStore.theme).toBe("dark");

    themeStore.toggleTheme();
    await nextTick();

    expect(themeStore.theme).toBe("light");
    expect(themeStore.isDark).toBe(false);
    expect(themeStore.isLight).toBe(true);
    expect(localStorage.setItem).toHaveBeenCalledWith(
      THEME_STORAGE_KEY,
      "light"
    );
  });

  it("sets theme", async () => {
    const themeStore = useThemeStore();
    expect(themeStore.theme).toBe("dark");

    themeStore.setTheme("light");
    await nextTick();

    expect(themeStore.theme).toBe("light");
    expect(localStorage.setItem).toHaveBeenCalledWith(
      THEME_STORAGE_KEY,
      "light"
    );
  });

  describe("initializeTheme", () => {
    it("initializes theme from localStorage if present", () => {
      localStorage.setItem(THEME_STORAGE_KEY, "light");
      const themeStore = useThemeStore();

      themeStore.initializeTheme();

      expect(themeStore.theme).toBe("light");
    });

    it("initializes theme based on prefers-color-scheme: dark", () => {
      clearStore();
      setMatchMedia(true); // Prefers dark
      const themeStore = useThemeStore();

      themeStore.initializeTheme();

      expect(themeStore.theme).toBe("dark");
    });

    it("initializes theme based on prefers-color-scheme: light", () => {
      clearStore();
      setMatchMedia(false); // Prefers light
      const themeStore = useThemeStore();

      themeStore.initializeTheme();

      expect(themeStore.theme).toBe("light");
    });

    it("initializes with dark theme if localStorage has an invalid value", () => {
      localStorage.setItem(THEME_STORAGE_KEY, "invalid-theme");
      setMatchMedia(true); // Prefers dark
      const themeStore = useThemeStore();

      themeStore.initializeTheme();

      expect(themeStore.theme).toBe("dark");
    });
  });

  it("applies theme to documentElement", async () => {
    const themeStore = useThemeStore();

    const newTheme: Theme = "light";
    themeStore.setTheme(newTheme);
    await nextTick();

    expect(document.documentElement.setAttribute).toHaveBeenCalledWith(
      "data-theme",
      newTheme
    );
    expect(document.documentElement.classList.toggle).toHaveBeenCalledWith(
      "dark",
      false
    );
  });
});
