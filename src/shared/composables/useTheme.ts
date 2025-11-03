import { useThemeStore } from "@/store/theme";
import { storeToRefs } from "pinia";

export function useTheme() {
  const themeStore = useThemeStore();
  const { theme, isDark, isLight } = storeToRefs(themeStore);
  const { toggleTheme, setTheme, initializeTheme } = themeStore;

  return {
    theme,
    isDark,
    isLight,
    toggleTheme,
    setTheme,
    initializeTheme,
  };
}
