import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import { useI18n } from "vue-i18n";
import { LANGUAGE_STORAGE_KEY } from "@/shared/constants/language";

export const useLanguageStore = defineStore("language", () => {
  const currentLanguage = ref<string>("en");
  const { locale } = useI18n();

  const initializeLanguage = () => {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY) as string;
    if (stored && (stored === "en" || stored === "nl")) {
      currentLanguage.value = stored;
    } else {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith("nl")) {
        currentLanguage.value = "nl";
      } else {
        currentLanguage.value = "en";
      }
    }
    locale.value = currentLanguage.value;
  };

  const setLanguage = (language: string) => {
    currentLanguage.value = language;
  };

  watch(currentLanguage, (newLanguage) => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, newLanguage);
    locale.value = newLanguage;
  });

  const selectedLanguage = computed(() => currentLanguage.value);

  return {
    currentLanguage,
    selectedLanguage,
    setLanguage,
    initializeLanguage,
  };
});
