import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import type { Theme } from "@/shared/types/theme";

const THEME_STORAGE_KEY = "tv-show-project-theme";

export const useThemeStore = defineStore("theme", () => {
  const theme = ref<Theme>("dark");

  const isDark = computed(() => theme.value === "dark");
  const isLight = computed(() => theme.value === "light");

  const applyTheme = () => {
    document.documentElement.setAttribute("data-theme", theme.value);
    document.documentElement.classList.toggle("dark", theme.value === "dark");
  };

  const initializeTheme = () => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme;
    if (stored && (stored === "dark" || stored === "light")) {
      theme.value = stored;
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      theme.value = prefersDark ? "dark" : "light";
    }
  };

  const toggleTheme = () => {
    theme.value = theme.value === "dark" ? "light" : "dark";
  };

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme;
  };

  watch(theme, (newTheme) => {
    localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    applyTheme();
  });

  return {
    theme,
    isDark,
    isLight,
    toggleTheme,
    setTheme,
    initializeTheme,
  };
});
