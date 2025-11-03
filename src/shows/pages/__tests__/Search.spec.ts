import {
  mockRoute,
  mockRouterReplace,
  resetRouterMocks,
} from "@/test/mocks/vue-router";
import { ref } from "vue";
import { vi } from "vitest";
import { flushPromises } from "@vue/test-utils";
import { mountWithPlugins } from "@/test/utils/mountWithPlugins";
import SearchPage from "../Search.vue";
import { mockSearchResults } from "@/test/mocks/shows";
import ShowGrid from "../../components/ShowGrid.vue";

const mockSearchShows = vi.fn();
const mockClearSearch = vi.fn();

const mockUseSearch = {
  searchQuery: ref(""),
  searchResults: ref([]),
  loading: ref(false),
  error: ref<string | null>(null),
  hasResults: ref(false),
  hasQuery: ref(false),
  searchShows: mockSearchShows,
  clearSearch: mockClearSearch,
};

vi.mock("../../composables/useSearch", () => ({
  useSearch: () => mockUseSearch,
}));

const createWrapper = () => {
  return mountWithPlugins(SearchPage, {
    global: {
      stubs: {
        LoadingSpinner: true,
        ShowGrid: true,
        Search: true,
        X: true,
        AlertCircle: true,
        SearchIcon: true,
      },
    },
  });
};

describe("Search.vue", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    resetRouterMocks();

    mockUseSearch.loading.value = false;
    mockUseSearch.error.value = null;
    mockUseSearch.searchResults.value = [];
    mockUseSearch.hasResults.value = false;
    mockUseSearch.searchQuery.value = "";
    mockUseSearch.hasQuery.value = false;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the initial 'start search' state correctly", () => {
    const wrapper = createWrapper();
    expect(wrapper.find('[data-testid="start-search-message"]').exists()).toBe(
      true
    );
    expect(
      wrapper.find('[data-testid="search-results-container"]').exists()
    ).toBe(false);
  });

  it('performs search on mount if "q" query param exists', async () => {
    mockRoute.value = { query: { q: "initial query" } };
    createWrapper();
    await flushPromises();

    expect(mockSearchShows).toHaveBeenCalledWith("initial query");
  });

  it("triggers a debounced search on user input", async () => {
    const wrapper = createWrapper();
    const input = wrapper.find('input[type="text"]');

    await input.setValue("test");
    expect(mockSearchShows).not.toHaveBeenCalled();

    vi.advanceTimersByTime(300);
    await flushPromises();

    expect(mockSearchShows).toHaveBeenCalledWith("test");
    expect(mockRouterReplace).toHaveBeenCalledWith({ query: { q: "test" } });
  });

  it("triggers an immediate search on enter", async () => {
    const wrapper = createWrapper();
    const input = wrapper.find('input[type="text"]');

    await input.setValue("enter test");
    await input.trigger("keyup.enter");
    await flushPromises();

    expect(mockSearchShows).toHaveBeenCalledWith("enter test");
    expect(mockRouterReplace).toHaveBeenCalledWith({
      query: { q: "enter test" },
    });
  });

  it("clears the search", async () => {
    mockUseSearch.hasQuery.value = true;
    const wrapper = createWrapper();
    const clearButton = wrapper.find('[data-testid="clear-search-button"]');

    await clearButton.trigger("click");

    expect(mockClearSearch).toHaveBeenCalled();
    expect(mockRouterReplace).toHaveBeenCalledWith({ query: {} });
  });

  it("displays a loading indicator", () => {
    mockUseSearch.hasQuery.value = true;
    mockUseSearch.loading.value = true;
    const wrapper = createWrapper();

    expect(wrapper.find('[data-testid="loading-indicator"]').exists()).toBe(
      true
    );
  });

  it("displays an error message and allows retrying", async () => {
    mockUseSearch.hasQuery.value = true;
    mockUseSearch.error.value = "Something went wrong";
    const wrapper = createWrapper();
    await wrapper.find('input[type="text"]').setValue("fail");

    const errorContainer = wrapper.find('[data-testid="error-message"]');
    expect(errorContainer.exists()).toBe(true);
    expect(errorContainer.text()).toContain("Something went wrong");

    await errorContainer.find("button").trigger("click");
    expect(mockSearchShows).toHaveBeenCalled();
  });

  it("displays search results using ShowGrid", () => {
    mockUseSearch.hasQuery.value = true;
    mockUseSearch.hasResults.value = true;
    mockUseSearch.searchResults.value = mockSearchResults as any;
    const wrapper = createWrapper();

    const grid = wrapper.findComponent(ShowGrid);
    expect(grid.exists()).toBe(true);
    expect(grid.props("shows")).toEqual(mockSearchResults);
  });

  it("displays a no results message", () => {
    mockUseSearch.hasQuery.value = true;
    mockUseSearch.hasResults.value = false;
    mockUseSearch.searchQuery.value = "no results query";
    const wrapper = createWrapper();

    const noResults = wrapper.find('[data-testid="no-results-message"]');
    expect(noResults.exists()).toBe(true);
    expect(noResults.text()).toContain("search.noResultsMessage");
  });
});
