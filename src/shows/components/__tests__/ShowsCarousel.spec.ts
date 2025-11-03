import { mountWithPlugins } from "@/test/utils/mountWithPlugins";
import ShowsCarousel from "../ShowsCarousel.vue";
import ShowCard from "../ShowCard.vue";
import HorizontalScroller from "@/shared/components/HorizontalScroller.vue";
import { mockShows } from "@/test/mocks/shows";

vi.mock("@tanstack/vue-virtual", () => ({
  useVirtualizer: (options: { count: number; estimateSize: () => number }) => {
    const getVirtualItems = () => {
      if (options.count === 0) {
        return [];
      }
      return Array.from({ length: options.count }, (_, index) => ({
        index,
        key: index,
        start: index * options.estimateSize(),
        size: options.estimateSize(),
      }));
    };

    return {
      getVirtualItems,
      getTotalSize: () => options.count * options.estimateSize(),
    };
  },
}));

const createWrapper = (props = {}) => {
  return mountWithPlugins(ShowsCarousel, {
    props: {
      title: "Test Carousel",
      shows: mockShows,
      ...props,
    },
    global: {
      stubs: {
        HorizontalScroller: {
          template: "<div><slot /></div>",
          props: ["title"],
        },
        ShowCard: true,
      },
    },
  });
};

describe("ShowsCarousel.vue", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("passes the title to the HorizontalScroller", () => {
    const wrapper = createWrapper({ title: "My Awesome Shows" });
    const scroller = wrapper.findComponent(HorizontalScroller);
    expect(scroller.props("title")).toBe("My Awesome Shows");
  });

  it("renders the correct number of ShowCard components", () => {
    const wrapper = createWrapper();
    const cards = wrapper.findAllComponents(ShowCard);
    expect(cards.length).toBe(mockShows.length);
  });

  it("passes the correct show prop to each ShowCard", () => {
    const wrapper = createWrapper();
    const cards = wrapper.findAllComponents(ShowCard);
    cards.forEach((card, index) => {
      expect(card.props("show")).toEqual(mockShows[index]);
    });
  });

  it("renders no ShowCard components when the shows prop is empty", () => {
    const wrapper = createWrapper({ shows: [] });
    const cards = wrapper.findAllComponents(ShowCard);
    expect(cards.length).toBe(0);
  });
});
