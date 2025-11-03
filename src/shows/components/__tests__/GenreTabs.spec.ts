import GenreTabs from "../GenreTabs.vue";
import { mountWithPlugins } from "@/test/utils/mountWithPlugins";

const mockGenres = {
  Action: [1, 2],
  Comedy: [3, 4],
  Drama: [5, 6, 7],
};

const createWrapper = (props = {}) => {
  return mountWithPlugins(GenreTabs, {
    props: {
      genres: mockGenres,
      ...props,
    },
    global: {
      stubs: {
        HorizontalScroller: {
          template: "<div><slot /></div>",
        },
      },
    },
  });
};

describe("GenreTabs.vue", () => {
  it("renders all genres with their correct counts", () => {
    const wrapper = createWrapper();
    const genreButtons = wrapper.findAll("button");

    expect(genreButtons.length).toBe(Object.keys(mockGenres).length);

    const actionTab = genreButtons.find((b) => b.text().includes("Action"));
    expect(actionTab?.text()).toContain("(2)");

    const dramaTab = genreButtons.find((b) => b.text().includes("Drama"));
    expect(dramaTab?.text()).toContain("(3)");
  });

  it('emits "scroll-to-genre" with the genre name on click', async () => {
    const wrapper = createWrapper();
    const comedyTab = wrapper.find('[data-testid="genre-tab-Comedy"]');

    await comedyTab?.trigger("click");

    expect(wrapper.emitted("scroll-to-genre")).toBeTruthy();
    expect(wrapper.emitted("scroll-to-genre")?.[0]).toEqual(["Comedy"]);
  });
});
