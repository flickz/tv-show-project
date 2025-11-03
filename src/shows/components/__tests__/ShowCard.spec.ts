import { mountWithPlugins } from "@/test/utils/mountWithPlugins";
import ShowCard from "../ShowCard.vue";
import { mockShow } from "@/test/mocks/shows";

const createWrapper = (props = {}) => {
  return mountWithPlugins(ShowCard, {
    props: {
      show: mockShow,
      ...props,
    },
  });
};

describe("ShowCard.vue", () => {
  it("renders all show details correctly", () => {
    const wrapper = createWrapper();

    expect(wrapper.find("h3").text()).toBe(mockShow.name);
    expect(wrapper.text()).toContain(
      new Date(mockShow.premiered).getFullYear()
    );
    expect(wrapper.text()).toContain(mockShow.status.toLowerCase());
    expect(wrapper.find('[data-testid="rating-badge"]').text()).toContain(
      "8.5"
    );
    expect(wrapper.findAll('[data-testid="genre-tag"]').length).toBe(2);
    expect(wrapper.find("p").text()).toContain("This is a test show summary.");
  });

  it("navigates to the correct show details page on click", () => {
    const wrapper = createWrapper();
    const link = wrapper.findComponent({ name: "RouterLink" });
    expect(link.props("to")).toEqual({
      name: "ShowDetails",
      params: { id: mockShow.id.toString() },
    });
  });

  it("renders an image placeholder if the show has no image", () => {
    const showWithoutImage = { ...mockShow, image: null };
    const wrapper = createWrapper({ show: showWithoutImage });
    expect(wrapper.find('[data-testid="image-placeholder"]').exists()).toBe(
      true
    );
  });

  it("does not render a rating badge if the show has no rating", () => {
    const showWithoutRating = { ...mockShow, rating: { average: null } };
    const wrapper = createWrapper({ show: showWithoutRating });
    expect(wrapper.find('[data-testid="rating-badge"]').exists()).toBe(false);
  });

  it("strips HTML from the summary", () => {
    const showWithHtmlSummary = {
      ...mockShow,
      summary: "<p><b>Bold</b> and <i>italic</i> text.</p>",
    };
    const wrapper = createWrapper({ show: showWithHtmlSummary });
    expect(wrapper.find("p").text()).toBe("Bold and italic text.");
    expect(wrapper.find("p").html()).not.toContain("<p>");
    expect(wrapper.find("p").html()).not.toContain("<b>");
  });
});
