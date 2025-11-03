import { nextTick } from "vue";
import { Mock } from "vitest";
import { flushPromises } from "@vue/test-utils";

import { useSearch } from "../useSearch";
import { tvMazeApi } from "@/services/api";
import { renderComposable } from "@/test/utils/renderComposable";
import { mockSearchResults } from "@/test/mocks/shows";

vi.mock("@/services/api", () => ({
  tvMazeApi: {
    searchShows: vi.fn(),
  },
}));

describe("useSearch", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should have the correct initial state", () => {
    const { result } = renderComposable(() => useSearch());

    expect(result.searchQuery.value).toBe("");
    expect(result.searchResults.value).toEqual([]);
    expect(result.loading.value).toBe(false);
    expect(result.error.value).toBe(null);
    expect(result.hasResults.value).toBe(false);
    expect(result.hasQuery.value).toBe(false);
    expect(tvMazeApi.searchShows).not.toHaveBeenCalled();
  });

  it("should not trigger a search for an empty or whitespace query", async () => {
    const { result } = renderComposable(() => useSearch());
    await result.searchShows("   ");

    expect(result.searchQuery.value).toBe("");
    expect(tvMazeApi.searchShows).not.toHaveBeenCalled();
  });

  it("should trigger a search, update loading state, and return results", async () => {
    let resolveSearch: (value: unknown) => void = () => {};
    const searchPromise = new Promise((resolve) => {
      resolveSearch = resolve;
    });
    (tvMazeApi.searchShows as Mock).mockReturnValue(searchPromise);
    const { result } = renderComposable(() => useSearch());

    const query = "test show";
    result.searchShows(query);
    await nextTick();

    expect(result.loading.value).toBe(true);
    expect(result.searchQuery.value).toBe(query);
    expect(tvMazeApi.searchShows).toHaveBeenCalledWith(query);

    resolveSearch(mockSearchResults);
    await flushPromises();

    expect(result.loading.value).toBe(false);
    expect(result.searchResults.value.length).toBe(2);
    expect(result.searchResults.value[0].name).toBe("Test Show");
    expect(result.hasResults.value).toBe(true);
  });

  it("should filter out search results without image or summary", async () => {
    const searchResultsWithMissingData = [
      ...mockSearchResults,
      {
        score: 0.8,
        show: { ...mockSearchResults[0].show, id: 3, image: null },
      },
      {
        score: 0.7,
        show: { ...mockSearchResults[1].show, id: 4, summary: null },
      },
    ];
    (tvMazeApi.searchShows as Mock).mockResolvedValue(
      searchResultsWithMissingData
    );
    const { result } = renderComposable(() => useSearch());

    const query = "test";
    await result.searchShows(query);
    await flushPromises();

    expect(result.searchResults.value.length).toBe(2);
    expect(result.searchResults.value.find((s) => s.id === 3)).toBeUndefined();
    expect(result.searchResults.value.find((s) => s.id === 4)).toBeUndefined();
  });

  it("should handle API errors during search", async () => {
    const errorMessage = "Network Error";
    (tvMazeApi.searchShows as Mock).mockRejectedValue(new Error(errorMessage));
    const { result } = renderComposable(() => useSearch());

    const query = "error case";
    await result.searchShows(query);
    await flushPromises();

    expect(result.loading.value).toBe(false);
    expect(result.error.value).toBe(errorMessage);
    expect(result.hasResults.value).toBe(false);
    expect(result.searchResults.value).toEqual([]);
  });

  it("should clear the search query", async () => {
    (tvMazeApi.searchShows as Mock).mockResolvedValue(mockSearchResults);
    const { result } = renderComposable(() => useSearch());

    await result.searchShows("test show");
    await flushPromises();

    expect(result.searchQuery.value).toBe("test show");
    expect(result.searchResults.value.length).toBeGreaterThan(0);

    result.clearSearch();
    await nextTick();

    expect(result.searchQuery.value).toBe("");
    expect(result.hasQuery.value).toBe(false);
  });
});
