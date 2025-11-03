import { setActivePinia, createPinia } from "pinia";
import { ref, nextTick } from "vue";

import { useLanguageStore } from "@/store/language";
import { LANGUAGE_STORAGE_KEY } from "@/shared/constants/language";
import { setupLocalStorageMock } from "@/test/mocks/localStorage";

const locale = ref("en");

vi.mock("vue-i18n", () => ({
  useI18n: () => ({
    locale,
  }),
}));

describe("Store: language", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    setupLocalStorageMock();
    locale.value = "en";
    Object.defineProperty(navigator, "language", {
      value: "en-US",
      configurable: true,
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("initializes with default values", () => {
    const languageStore = useLanguageStore();
    expect(languageStore.currentLanguage).toBe("en");
    expect(languageStore.selectedLanguage).toBe("en");
  });

  describe("initializeLanguage", () => {
    it("initializes with stored language from localStorage", () => {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, "nl");
      const languageStore = useLanguageStore();
      languageStore.initializeLanguage();
      expect(languageStore.currentLanguage).toBe("nl");
      expect(locale.value).toBe("nl");
    });

    it('initializes with browser language if it is "nl"', () => {
      Object.defineProperty(navigator, "language", {
        value: "nl-NL",
        configurable: true,
      });
      const languageStore = useLanguageStore();
      languageStore.initializeLanguage();
      expect(languageStore.currentLanguage).toBe("nl");
      expect(locale.value).toBe("nl");
    });

    it('defaults to "en" for unsupported browser language', () => {
      Object.defineProperty(navigator, "language", {
        value: "fr-FR",
        configurable: true,
      });
      const languageStore = useLanguageStore();
      languageStore.initializeLanguage();
      expect(languageStore.currentLanguage).toBe("en");
      expect(locale.value).toBe("en");
    });
  });

  it("sets the language", async () => {
    const languageStore = useLanguageStore();
    languageStore.setLanguage("nl");
    await nextTick();

    expect(languageStore.currentLanguage).toBe("nl");
    expect(localStorage.setItem).toHaveBeenCalledWith(
      LANGUAGE_STORAGE_KEY,
      "nl"
    );
    expect(locale.value).toBe("nl");
  });
});
