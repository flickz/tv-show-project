import { vi } from "vitest";
import { mountWithPlugins, router } from "@/test/utils/mountWithPlugins";
import Pagination from "../Pagination.vue";

const createWrapper = (props = {}) => {
  return mountWithPlugins(Pagination, {
    props: {
      currentPage: 5,
      totalPages: 10,
      ...props,
    },
  });
};

describe("Pagination.vue", () => {
  const pushSpy = vi.spyOn(router, "push");

  afterEach(() => {
    pushSpy.mockClear();
  });

  it("renders the correct visible page numbers", () => {
    const wrapper = createWrapper();
    const pageLinks = wrapper.findAllComponents({ name: "RouterLink" });
    const pages = pageLinks
      .map((link) => link.text())
      .filter((t) => /^\d+$/.test(t));
    expect(pages).toEqual(["4", "5", "6", "7", "8"]);
  });

  it("applies active styles to the current page", () => {
    const wrapper = createWrapper({ currentPage: 7 });
    const activeLink = wrapper.find(".bg-primary-600");
    expect(activeLink.text()).toBe("8");
  });

  it('disables "previous" buttons on the first page', () => {
    const wrapper = createWrapper({ currentPage: 0 });
    const prevPageButton = wrapper.findComponent(
      'a[title="home.previousPage"]'
    );
    expect(prevPageButton.classes()).toContain("pointer-events-none");
  });

  it('disables "next" buttons on the last page', () => {
    const wrapper = createWrapper({ currentPage: 9, totalPages: 10 });
    const nextPageButton = wrapper.findComponent('a[title="home.nextPage"]');
    expect(nextPageButton.classes()).toContain("pointer-events-none");
  });

  it("navigates correctly using arrow buttons", async () => {
    const wrapper = createWrapper({ currentPage: 5 });

    await wrapper.find('a[title="home.nextPage"]').trigger("click");
    expect(pushSpy).toHaveBeenCalledWith({ query: { page: 6 } });

    await wrapper.find('a[title="home.previousPage"]').trigger("click");
    expect(pushSpy).toHaveBeenCalledWith({ query: { page: 4 } });
  });

  it("jumps to the correct page via input", async () => {
    const wrapper = createWrapper();
    const input = wrapper.find('input[type="number"]');
    const goButton = wrapper.find("button");

    await input.setValue("8");
    await goButton.trigger("click");

    expect(pushSpy).toHaveBeenCalledWith({ query: { page: 7 } });
  });

  it("does not jump to page if input is invalid", async () => {
    const wrapper = createWrapper({ totalPages: 10 });
    const input = wrapper.find('input[type="number"]');
    const goButton = wrapper.find("button");

    await input.setValue("11");
    await goButton.trigger("click");
    expect(pushSpy).not.toHaveBeenCalled();

    await input.setValue("0");
    await goButton.trigger("click");
    expect(pushSpy).not.toHaveBeenCalled();
  });
});
