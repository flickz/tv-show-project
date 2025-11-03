import { ref, nextTick } from "vue";
import { Mock } from "vitest";
import { flushPromises } from "@vue/test-utils";

import { tvMazeApi } from "@/services/api";
import { renderComposable } from "@/test/utils/renderComposable";
import { mockShows } from "@/test/mocks/shows";

import { useShows } from "../useShows";

vi.mock("@/services/api", () => ({
  tvMazeApi: {
    getShows: vi.fn(),
  },
}));

describe("useShows", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should return the correct initial state", () => {
    (tvMazeApi.getShows as Mock).mockResolvedValue(mockShows);
    const { result } = renderComposable(() => useShows(1));

    expect(result.isLoading.value).toBe(true);
    expect(result.showsCount.value).toBe(0);
    expect(Object.keys(result.showsById.value).length).toBe(0);
    expect(Object.keys(result.genres.value).length).toBe(0);
    expect(result.isError.value).toBe(false);
    expect(result.error.value).toBe(null);
  });

  it("should fetch shows and update state on success", async () => {
    (tvMazeApi.getShows as Mock).mockResolvedValue(mockShows);
    const { result } = renderComposable(() => useShows(1));

    await flushPromises();

    expect(result.isLoading.value).toBe(false);
    expect(result.showsCount.value).toBe(3);
    expect(result.showsById.value[1].name).toBe("Test Show");
    expect(result.showsById.value[2].name).toBe("Another Show");
  });

  it("should handle API errors", async () => {
    const error = new Error("Failed to fetch");
    (tvMazeApi.getShows as Mock).mockRejectedValue(error);
    const { result } = renderComposable(() => useShows(1));

    await flushPromises();

    expect(result.isLoading.value).toBe(false);
    expect(result.isError.value).toBe(true);
    expect(result.error.value).toEqual(error);
  });

  it("should correctly compute genres", async () => {
    (tvMazeApi.getShows as Mock).mockResolvedValue(mockShows);
    const { result } = renderComposable(() => useShows(1));

    await flushPromises();

    const genres = result.genres.value;
    expect(Object.keys(genres)).toEqual([
      "Action",
      "Comedy",
      "Drama",
      "Mystery",
      "Thriller",
    ]);
    expect(genres["Action"]).toEqual([1]);
    expect(genres["Comedy"]).toEqual([2]);
    expect(genres["Drama"]).toEqual([1]);
    expect(genres["Mystery"]).toEqual([3]);
    expect(genres["Thriller"]).toEqual([3]);
  });

  it("should react to page changes", async () => {
    const page = ref(1);
    (tvMazeApi.getShows as Mock).mockResolvedValue(mockShows);
    const { result } = renderComposable(() => useShows(page));

    expect(tvMazeApi.getShows).toHaveBeenCalledWith(1);

    await result.refetch();
    page.value = 2;
    await nextTick();

    expect(tvMazeApi.getShows).toHaveBeenCalledWith(2);
  });

  it("filters out shows without an image or summary", async () => {
    const showsWithMissingData = [
      ...mockShows,
      { ...mockShows[0], id: 4, image: null },
      { ...mockShows[1], id: 5, summary: null },
    ];
    (tvMazeApi.getShows as Mock).mockResolvedValue(showsWithMissingData);
    const { result } = renderComposable(() => useShows(1));

    await flushPromises();

    expect(result.showsCount.value).toBe(3);
    expect(result.showsById.value[4]).toBeUndefined();
    expect(result.showsById.value[5]).toBeUndefined();
  });
});
