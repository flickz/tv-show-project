import {
  mockGoBack,
  mockRouterPush,
  resetRouterMocks,
} from "@/test/mocks/vue-router";
import { ref } from "vue";
import { vi } from "vitest";
import { mountWithPlugins } from "@/test/utils/mountWithPlugins";
import ShowDetails from "../ShowDetails.vue";
import { mockShow, mockCast, mockEpisodes } from "@/test/mocks/shows";

const mockUseShowDetails = {
  show: ref(null),
  episodes: ref([]),
  cast: ref([]),
  loading: ref(false),
  error: ref(null),
};

vi.mock("../../composables/useShowDetails", () => ({
  useShowDetails: () => mockUseShowDetails,
}));

const createWrapper = (props = {}) => {
  return mountWithPlugins(ShowDetails, {
    props: {
      id: "1",
      ...props,
    },
    global: {
      stubs: {
        LoadingSpinner: true,
        RouterLink: true,
        Star: true,
        ImageIcon: true,
        User: true,
        ExternalLink: true,
        AlertCircle: true,
        ArrowLeft: true,
      },
    },
  });
};

describe("ShowDetails.vue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetRouterMocks();
    mockUseShowDetails.loading.value = false;
    mockUseShowDetails.error.value = null;
    mockUseShowDetails.show.value = mockShow as any;
    mockUseShowDetails.episodes.value = mockEpisodes as any;
    mockUseShowDetails.cast.value = mockCast as any;
  });

  it("displays a loading indicator", () => {
    mockUseShowDetails.loading.value = true;
    const wrapper = createWrapper();
    expect(wrapper.find('[data-testid="loading-indicator"]').exists()).toBe(
      true
    );
  });

  it("displays an error message", () => {
    mockUseShowDetails.error.value = "Failed to load" as any;
    const wrapper = createWrapper();
    const error = wrapper.find('[data-testid="error-message"]');
    expect(error.exists()).toBe(true);
    expect(error.text()).toContain("Failed to load");
  });

  it("renders all show details on success", () => {
    const wrapper = createWrapper();
    const details = wrapper.find('[data-testid="show-details"]');
    expect(details.exists()).toBe(true);

    expect(details.text()).toContain(mockShow.name);
    expect(details.text()).toContain(mockShow.rating.average!.toFixed(1));
    expect(details.text()).toContain(
      new Date(mockShow.premiered).getFullYear()
    );
    expect(details.find('[data-testid="prose"]').html()).toContain(
      mockShow.summary
    );

    expect(details.findAll('[data-testid="cast-member"]').length).toBe(
      mockCast.length
    );
    expect(details.text()).toContain(mockCast[0].person.name);

    expect(details.text()).toContain(mockEpisodes.length.toString());
  });

  it("handles the back button click when history exists", async () => {
    vi.spyOn(window.history, "length", "get").mockReturnValue(2);
    const wrapper = createWrapper();
    await wrapper.find('[data-testid="back-button"]').trigger("click");
    expect(mockGoBack).toHaveBeenCalled();
    expect(mockRouterPush).not.toHaveBeenCalled();
  });

  it("handles the back button click by pushing to home when no history exists", async () => {
    vi.spyOn(window.history, "length", "get").mockReturnValue(1);
    const wrapper = createWrapper();
    await wrapper.find('[data-testid="back-button"]').trigger("click");
    expect(mockRouterPush).toHaveBeenCalledWith("/");
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it("does not render rating if unavailable", () => {
    mockUseShowDetails.show.value = {
      ...mockShow,
      rating: { average: null },
    } as any;
    const wrapper = createWrapper();
    expect(wrapper.find('[data-testid="rating"]').exists()).toBe(false);
  });
});
