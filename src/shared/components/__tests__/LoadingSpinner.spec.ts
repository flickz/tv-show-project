import { mount } from "@vue/test-utils";
import LoadingSpinner from "../LoadingSpinner.vue";

describe("LoadingSpinner.vue", () => {
  it("renders correctly", () => {
    const wrapper = mount(LoadingSpinner);
    expect(wrapper.exists()).toBe(true);
  });

  it("contains two spinning div elements", () => {
    const wrapper = mount(LoadingSpinner);
    const spinningDivs = wrapper.findAll(".animate-spin");
    expect(spinningDivs.length).toBe(2);
  });

  it("has the correct structure and classes for styling", () => {
    const wrapper = mount(LoadingSpinner);
    const mainSpinner = wrapper.find(
      ".w-12.h-12.border-4.border-surface-600.border-t-primary-500.rounded-full.animate-spin"
    );
    const secondarySpinner = wrapper.find(
      ".absolute.inset-0.w-12.h-12.border-4.border-transparent.border-r-primary-400.rounded-full.animate-spin.animation-delay-150"
    );

    expect(mainSpinner.exists()).toBe(true);
    expect(secondarySpinner.exists()).toBe(true);
  });
});
