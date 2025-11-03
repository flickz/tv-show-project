import { ref } from "vue";
import LanguageDropdown from "../LanguageDropdown.vue";
import { mountWithPlugins } from "@/test/utils/mountWithPlugins";

const setLanguageMock = vi.fn();
const selectedLanguageRef = ref("en");

vi.mock("@/shared/composables/useLanguage", () => ({
  useLanguage: () => ({
    selectedLanguage: selectedLanguageRef,
    setLanguage: setLanguageMock,
  }),
}));

describe("LanguageDropdown.vue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    selectedLanguageRef.value = "en";
  });

  it("renders the language dropdown button with the current language", () => {
    const wrapper = mountWithPlugins(LanguageDropdown);
    expect(wrapper.text()).toContain("en");
  });

  it("hides the language list by default", () => {
    const wrapper = mountWithPlugins(LanguageDropdown);
    expect(wrapper.find('[data-testid="language-list"]').exists()).toBe(false);
  });

  it("shows the language list when the button is clicked", async () => {
    const wrapper = mountWithPlugins(LanguageDropdown);
    await wrapper.find("button").trigger("click");
    expect(wrapper.find('[data-testid="language-list"]').exists()).toBe(true);
  });

  it("calls setLanguage and hides the dropdown when a language is selected", async () => {
    const wrapper = mountWithPlugins(LanguageDropdown);
    await wrapper.find("button").trigger("click");

    await wrapper.find('[data-testid="language-list"] button').trigger("click");

    expect(setLanguageMock).toHaveBeenCalledWith("en");
    expect(wrapper.find('[data-testid="language-list"]').exists()).toBe(false);
  });

  it("hides the dropdown when clicking outside", async () => {
    const wrapper = mountWithPlugins(LanguageDropdown);
    await wrapper.find("button").trigger("click");
    expect(wrapper.find('[data-testid="language-list"]').exists()).toBe(true);

    await wrapper
      .find('[data-testid="click-outside-overlay"]')
      .trigger("click");
    expect(wrapper.find('[data-testid="language-list"]').exists()).toBe(false);
  });
});
