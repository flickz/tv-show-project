import { mountWithPlugins } from "@/test/utils/mountWithPlugins";
import ShowGrid from "../ShowGrid.vue";
import ShowCard from "../ShowCard.vue";
import { mockShows } from "@/test/mocks/shows";

const createWrapper = (props = {}) => {
  return mountWithPlugins(ShowGrid, {
    props: {
      shows: mockShows,
      ...props,
    },
    global: {
      stubs: {
        ShowCard: true,
      },
    },
  });
};

describe("ShowGrid.vue", () => {
  it("renders the correct number of ShowCard components", () => {
    const wrapper = createWrapper();
    const cards = wrapper.findAllComponents(ShowCard);
    expect(cards.length).toBe(mockShows.length);
  });

  it("passes the correct show prop to each ShowCard component", () => {
    const wrapper = createWrapper();
    const cards = wrapper.findAllComponents(ShowCard);
    cards.forEach((card, index) => {
      expect(card.props("show")).toEqual(mockShows[index]);
    });
  });

  it("renders no ShowCard components when shows prop is empty", () => {
    const wrapper = createWrapper({ shows: [] });
    const cards = wrapper.findAllComponents(ShowCard);
    expect(cards.length).toBe(0);
  });
});
