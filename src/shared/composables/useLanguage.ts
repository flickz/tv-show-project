import { useLanguageStore } from "@/store/language";
import { storeToRefs } from "pinia";

export function useLanguage() {
  const languageStore = useLanguageStore();
  const { setLanguage, initializeLanguage } = languageStore;
  const { selectedLanguage } = storeToRefs(languageStore);

  return {
    selectedLanguage,
    setLanguage,
    initializeLanguage,
  };
}
