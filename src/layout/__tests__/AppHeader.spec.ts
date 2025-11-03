import { vi } from "vitest";
import { ref, computed } from "vue";
import { mountWithPlugins, router } from "@/test/utils/mountWithPlugins";
import AppHeader from "../AppHeader.vue";
import LanguageDropdown from "@/shared/components/LanguageDropdown.vue";

const mockToggleTheme = vi.fn();
const mockIsDark = ref(true);

vi.mock("@/shared/composables/useTheme", () => ({
  useTheme: () => ({
    isDark: computed(() => mockIsDark.value),
    toggleTheme: mockToggleTheme,
  }),
}));

const createWrapper = () => {
  return mountWithPlugins(AppHeader, {
    global: {
      stubs: {
        Tv: true,
        Sun: true,
        Moon: true,
        Search: true,
      },
    },
  });
};

describe("AppHeader.vue", () => {
  const pushSpy = vi.spyOn(router, "push");

  beforeEach(() => {
    pushSpy.mockClear();
    mockToggleTheme.mockClear();
    mockIsDark.value = true;
  });

  it("renders the logo and title", () => {
    const wrapper = createWrapper();
    const logoLink = wrapper.find("a.group");
    expect(logoLink.exists()).toBe(true);
    const routerLink = wrapper.findComponent({ name: "RouterLink" });
    expect(routerLink.props("to")).toBe("/");
    expect(wrapper.text()).toContain("navigation.showHub");
  });

  it("renders navigation links", () => {
    const wrapper = createWrapper();
    const homeLink = wrapper.find('[data-testid="home-link"]');
    const searchLink = wrapper.find('[data-testid="search-link"]');

    expect(homeLink.exists()).toBe(true);
    expect(homeLink.text()).toBe("navigation.home");
    expect(homeLink.attributes("to")).toBe(undefined);

    expect(searchLink.exists()).toBe(true);
    expect(searchLink.text()).toBe("navigation.search");
    expect(searchLink.attributes("to")).toBe(undefined);
  });

  it("renders the LanguageDropdown component", () => {
    const wrapper = createWrapper();
    expect(wrapper.findComponent(LanguageDropdown).exists()).toBe(true);
  });

  it("toggles theme when the theme button is clicked", async () => {
    const wrapper = createWrapper();
    const themeButton = wrapper.find('button[title*="theme.switchTo"]');
    await themeButton.trigger("click");
    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it("performs a quick search when enter is pressed in the search input", async () => {
    const wrapper = createWrapper();
    const searchInput = wrapper.find('input[type="text"]');
    await searchInput.setValue("breaking bad");
    await searchInput.trigger("keyup.enter");

    expect(pushSpy).toHaveBeenCalledWith({
      name: "Search",
      query: { q: "breaking bad" },
    });
  });

  it("does not perform quick search if query is empty", async () => {
    const wrapper = createWrapper();
    const searchInput = wrapper.find('input[type="text"]');
    await searchInput.setValue("   ");
    await searchInput.trigger("keyup.enter");
    expect(pushSpy).not.toHaveBeenCalled();
  });

  it("navigates to search page on mobile search icon click", () => {
    const wrapper = createWrapper();
    const mobileSearchLink = wrapper
      .findAllComponents({ name: "RouterLink" })
      .find((c) => c.classes().includes("md:hidden"));
    expect(mobileSearchLink?.props("to")).toBe("/search");
  });
});
