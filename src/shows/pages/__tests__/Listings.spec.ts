import { ref, nextTick } from "vue";
import { vi } from "vitest";
import { mountWithPlugins } from "@/test/utils/mountWithPlugins";
import Listings from "../Listings.vue";
import { mockShows } from "@/test/mocks/shows";

import GenreTabs from "../../components/GenreTabs.vue";
import ShowLoadingSkeleton from "../../components/ShowLoadingSkeleton.vue";
import ShowsCarousel from "../../components/ShowsCarousel.vue";
import Pagination from "../../components/Pagination.vue";

const mockRefetch = vi.fn();
const mockUseShows = {
  showsCount: ref(0),
  showsById: ref({}),
  genres: ref({}),
  isLoading: ref(false),
  error: ref<Error | null>(null),
  refetch: mockRefetch,
  totalPages: ref(50),
};

vi.mock("../../composables/useShows", () => ({
  useShows: () => mockUseShows,
}));

const createWrapper = (props = {}) => {
  return mountWithPlugins(Listings, {
    props: {
      page: 0,
      ...props,
    },
    global: {
      stubs: {
        GenreTabs: true,
        ShowLoadingSkeleton: true,
        ShowsCarousel: true,
        Pagination: true,
        RouterLink: true,
        AlertCircle: true,
        Tv: true,
      },
    },
  });
};

const showsByIdMock = mockShows.reduce((acc, show) => {
  acc[show.id] = show;
  return acc;
}, {} as any);

const genresMock = {
  Action: [1],
  Drama: [1],
  Comedy: [2],
  Mystery: [3],
  Thriller: [3],
};

describe("Listings.vue", () => {
  beforeEach(() => {
    mockUseShows.isLoading.value = false;
    mockUseShows.error.value = null;
    mockUseShows.showsCount.value = mockShows.length;
    mockUseShows.showsById.value = showsByIdMock;
    mockUseShows.genres.value = genresMock;
    mockRefetch.mockClear();
  });

  it("displays a loading skeleton when loading", () => {
    mockUseShows.isLoading.value = true;
    const wrapper = createWrapper();
    expect(wrapper.findComponent(ShowLoadingSkeleton).exists()).toBe(true);
    expect(wrapper.findComponent(ShowsCarousel).exists()).toBe(false);
  });

  it("displays an error message and retry button on error", async () => {
    mockUseShows.error.value = new Error("Failed to fetch");
    const wrapper = createWrapper();

    expect(wrapper.find('[data-testid="error-message"]').exists()).toBe(true);
    const retryButton = wrapper.find("button");
    expect(retryButton.text()).toBe("common.retry");

    await retryButton.trigger("click");
    expect(mockRefetch).toHaveBeenCalled();
  });

  it("displays genre carousels and pagination on success", () => {
    const wrapper = createWrapper({ page: 2 });

    expect(wrapper.findComponent(GenreTabs).exists()).toBe(true);
    expect(wrapper.findComponent(GenreTabs).props("genres")).toEqual(
      genresMock
    );

    const carousels = wrapper.findAllComponents(ShowsCarousel);
    expect(carousels.length).toBe(Object.keys(genresMock).length);
    expect(carousels[0].props("title")).toContain("Action");

    expect(wrapper.findComponent(Pagination).exists()).toBe(true);
    expect(wrapper.findComponent(Pagination).props("currentPage")).toBe(2);
    expect(wrapper.findComponent(Pagination).props("totalPages")).toBe(50);
  });

  it("displays an empty state message when no shows are found", () => {
    mockUseShows.showsCount.value = 0;
    mockUseShows.genres.value = {};
    const wrapper = createWrapper();

    expect(wrapper.find('[data-testid="empty-state"]').exists()).toBe(true);
    expect(wrapper.findComponent(ShowsCarousel).exists()).toBe(false);
  });

  it("reacts to page prop changes", async () => {
    const wrapper = createWrapper({ page: 0 });
    expect(wrapper.findComponent(Pagination).props("currentPage")).toBe(0);

    await wrapper.setProps({ page: 5 });
    await nextTick();

    expect(wrapper.findComponent(Pagination).props("currentPage")).toBe(5);
  });
});
