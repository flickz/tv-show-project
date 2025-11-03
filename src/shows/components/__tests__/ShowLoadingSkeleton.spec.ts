import { mount } from "@vue/test-utils";
import ShowLoadingSkeleton from "../ShowLoadingSkeleton.vue";

const createWrapper = (props = {}) => {
  return mount(ShowLoadingSkeleton, { props });
};

describe("ShowLoadingSkeleton.vue", () => {
  it("renders the correct number of skeleton cards based on the count prop", () => {
    const wrapper = createWrapper({ count: 5 });
    const skeletons = wrapper.findAll(".card");
    expect(skeletons.length).toBe(5);
  });

  it("renders the default number of skeleton cards when no count is provided", () => {
    const wrapper = createWrapper();
    const skeletons = wrapper.findAll(".card");
    expect(skeletons.length).toBe(12);
  });

  it("renders zero cards when count is 0", () => {
    const wrapper = createWrapper({ count: 0 });
    const skeletons = wrapper.findAll(".card");
    expect(skeletons.length).toBe(0);
  });
});
