import { mount, VueWrapper } from "@vue/test-utils";
import { nextTick } from "vue";
import HorizontalScroller from "../HorizontalScroller.vue";

Element.prototype.scrollBy = vi.fn();

const createWrapper = (props = {}, slotContent = "") => {
  return mount(HorizontalScroller, {
    props,
    slots: {
      default: slotContent || `<div>Default Slot</div>`,
    },
    global: {
      stubs: {
        ChevronLeft: true,
        ChevronRight: true,
      },
    },
  });
};

describe("HorizontalScroller.vue", () => {
  it("renders the title and slot content", () => {
    const wrapper = createWrapper(
      { title: "Test Title" },
      `<div data-testid="slot-content"></div>`
    );
    expect(wrapper.find("h2").text()).toBe("Test Title");
    expect(wrapper.find('[data-testid="slot-content"]').exists()).toBe(true);
  });

  it("does not render the header if no title is provided", () => {
    const wrapper = createWrapper({ title: "" });
    expect(wrapper.find("h2").exists()).toBe(false);
  });

  it("calls scrollBy with the correct amount on button clicks", async () => {
    const wrapper = createWrapper({ title: "Test", scrollAmount: 250 });
    const scrollerEl = wrapper.find<HTMLElement>(
      '[class*="overflow-x-auto"]'
    ).element;
    const scrollBySpy = vi.spyOn(scrollerEl, "scrollBy");

    Object.defineProperty(scrollerEl, "scrollWidth", {
      configurable: true,
      value: 2000,
    });
    Object.defineProperty(scrollerEl, "clientWidth", {
      configurable: true,
      value: 500,
    });

    scrollerEl.scrollLeft = 100;
    await wrapper.find('[class*="overflow-x-auto"]').trigger("scroll");
    await nextTick();

    // Test right scroll
    await wrapper.find('[data-testid="scroll-right"]').trigger("click");
    expect(scrollBySpy).toHaveBeenLastCalledWith({
      left: 250,
      behavior: "smooth",
    });

    // Test left scroll
    await wrapper.find('[data-testid="scroll-left"]').trigger("click");
    expect(scrollBySpy).toHaveBeenLastCalledWith({
      left: -250,
      behavior: "smooth",
    });

    expect(scrollBySpy).toHaveBeenCalledTimes(2);
  });

  describe("scroll button disabled state", () => {
    let wrapper: VueWrapper<any>;
    let scrollerEl: HTMLElement;

    beforeEach(async () => {
      wrapper = createWrapper(
        { title: "Test" },
        `<div style="width: 2000px"></div>`
      );
      scrollerEl = wrapper.find<HTMLElement>(
        '[class*="overflow-x-auto"]'
      ).element;

      Object.defineProperty(scrollerEl, "scrollWidth", {
        configurable: true,
        value: 2000,
      });
      Object.defineProperty(scrollerEl, "clientWidth", {
        configurable: true,
        value: 500,
      });
    });

    it("initializes correctly when scrollable", async () => {
      scrollerEl.scrollLeft = 0;
      await wrapper.find('[class*="overflow-x-auto"]').trigger("scroll");
      await nextTick();

      const leftButton = wrapper.find('[data-testid="scroll-left"]');
      const rightButton = wrapper.find('[data-testid="scroll-right"]');

      expect(leftButton.attributes("disabled")).toBeDefined();
      expect(rightButton.attributes("disabled")).toBeUndefined();
    });

    it("updates correctly when scrolled to a middle position", async () => {
      scrollerEl.scrollLeft = 100;
      await wrapper.find('[class*="overflow-x-auto"]').trigger("scroll");
      await nextTick();

      const leftButton = wrapper.find('[data-testid="scroll-left"]');
      const rightButton = wrapper.find('[data-testid="scroll-right"]');

      expect(leftButton.attributes("disabled")).toBeUndefined();
      expect(rightButton.attributes("disabled")).toBeUndefined();
    });

    it("disables the right button when scrolled to the end", async () => {
      scrollerEl.scrollLeft = 1500;
      await wrapper.find('[class*="overflow-x-auto"]').trigger("scroll");
      await nextTick();

      const leftButton = wrapper.find('[data-testid="scroll-left"]');
      const rightButton = wrapper.find('[data-testid="scroll-right"]');

      expect(leftButton.attributes("disabled")).toBeUndefined();
      expect(rightButton.attributes("disabled")).toBeDefined();
    });
  });
});
