import { Mock } from "vitest";
import { flushPromises } from "@vue/test-utils";
import { ref } from "vue";

import { useShowDetails } from "../useShowDetails";
import { tvMazeApi } from "@/services/api";
import { renderComposable } from "@/test/utils/renderComposable";
import { mockShow, mockEpisodes, mockCast } from "@/test/mocks/shows";

vi.mock("@/services/api", () => ({
  tvMazeApi: {
    getShow: vi.fn(),
    getShowEpisodes: vi.fn(),
    getShowCast: vi.fn(),
  },
}));

describe("useShowDetails", () => {
  const showId = 1;

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should have correct initial state", () => {
    const { result } = renderComposable(() => useShowDetails(showId));
    expect(result.loading.value).toBe(true);
    expect(result.error.value).toBe(null);
    expect(result.show.value).toBe(null);
    expect(result.episodes.value).toEqual([]);
    expect(result.cast.value).toEqual([]);
  });

  it("should fetch all details and enter success state", async () => {
    (tvMazeApi.getShow as Mock).mockResolvedValue(mockShow);
    (tvMazeApi.getShowEpisodes as Mock).mockResolvedValue(mockEpisodes);
    (tvMazeApi.getShowCast as Mock).mockResolvedValue(mockCast);

    const { result } = renderComposable(() => useShowDetails(showId));

    await flushPromises();

    expect(result.loading.value).toBe(false);
    expect(result.error.value).toBe(null);
    expect(result.show.value?.name).toBe("Test Show");
    expect(result.episodes.value.length).toBe(2);
    expect(result.cast.value.length).toBe(2);
  });

  it("should remain in loading state until all queries are resolved", async () => {
    let resolveShow: (value: unknown) => void = () => {};
    const showPromise = new Promise((resolve) => (resolveShow = resolve));
    (tvMazeApi.getShow as Mock).mockReturnValue(showPromise);
    (tvMazeApi.getShowEpisodes as Mock).mockResolvedValue(mockEpisodes);
    (tvMazeApi.getShowCast as Mock).mockResolvedValue(mockCast);

    const { result } = renderComposable(() => useShowDetails(showId));

    await flushPromises();
    expect(result.loading.value).toBe(true);

    resolveShow(mockShow);
    await flushPromises();
    expect(result.loading.value).toBe(false);
  });

  it("should handle error from one of the queries", async () => {
    const errorMessage = "Failed to fetch show";
    (tvMazeApi.getShow as Mock).mockRejectedValue(new Error(errorMessage));
    (tvMazeApi.getShowEpisodes as Mock).mockResolvedValue(mockEpisodes);
    (tvMazeApi.getShowCast as Mock).mockResolvedValue(mockCast);

    const { result } = renderComposable(() => useShowDetails(showId));

    await flushPromises();

    expect(result.loading.value).toBe(false);
    expect(result.error.value).toBe(errorMessage);
    expect(result.show.value).toBe(null);
    expect(result.episodes.value.length).toBe(2);
    expect(result.cast.value.length).toBe(2);
  });

  it("should not fetch if ID is not provided", async () => {
    const showIdRef = ref<number | null>(null);
    renderComposable(() => useShowDetails(showIdRef.value as number));

    await flushPromises();

    expect(tvMazeApi.getShow).not.toHaveBeenCalled();
    expect(tvMazeApi.getShowEpisodes).not.toHaveBeenCalled();
    expect(tvMazeApi.getShowCast).not.toHaveBeenCalled();
  });

  it("should slice the cast to the first 10 members", async () => {
    const largeCast = Array.from({ length: 20 }, (_, i) => ({
      ...mockCast[0],
      person: { ...mockCast[0].person, id: i + 1 },
    }));
    (tvMazeApi.getShowCast as Mock).mockResolvedValue(largeCast);
    (tvMazeApi.getShow as Mock).mockResolvedValue(mockShow);
    (tvMazeApi.getShowEpisodes as Mock).mockResolvedValue(mockEpisodes);

    const { result } = renderComposable(() => useShowDetails(showId));

    await flushPromises();

    expect(result.cast.value.length).toBe(10);
  });
});
