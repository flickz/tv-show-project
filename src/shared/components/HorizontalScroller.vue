<template>
  <div class="relative">
    <div v-if="title" class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-content-primary">{{ title }}</h2>
      <div class="flex items-center space-x-2">
        <button
          @click="scrollLeft"
          :disabled="!canScrollLeft"
          class="p-2 rounded-lg bg-surface-800 hover:bg-surface-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          data-testid="scroll-left"
          :title="leftButtonTitle"
        >
          <ChevronLeft class="w-5 h-5 text-content-primary" />
        </button>
        <button
          @click="scrollRight"
          :disabled="!canScrollRight"
          class="p-2 rounded-lg bg-surface-800 hover:bg-surface-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          data-testid="scroll-right"
          :title="rightButtonTitle"
        >
          <ChevronRight class="w-5 h-5 text-content-primary" />
        </button>
      </div>
    </div>

    <!-- Scrollable Content -->
    <div
      ref="scrollerRef"
      :class="['overflow-x-auto scrollbar-hide scroll-smooth', containerClass]"
      @scroll="updateScrollButtons"
    >
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from "vue";
import { ChevronLeft, ChevronRight } from "lucide-vue-next";

interface Props {
  title?: string;
  scrollAmount?: number;
  containerClass?: string;
  leftButtonTitle?: string;
  rightButtonTitle?: string;
}

const props = withDefaults(defineProps<Props>(), {
  scrollAmount: 300,
  containerClass: "pb-4",
  leftButtonTitle: "Scroll Left",
  rightButtonTitle: "Scroll Right",
});

const scrollerRef = ref<HTMLElement>();
const canScrollLeft = ref(false);
const canScrollRight = ref(true);

defineExpose({
  scrollerRef,
});

const scrollLeft = () => {
  if (scrollerRef.value) {
    scrollerRef.value.scrollBy({
      left: -props.scrollAmount,
      behavior: "smooth",
    });
  }
};

const scrollRight = () => {
  if (scrollerRef.value) {
    scrollerRef.value.scrollBy({
      left: props.scrollAmount,
      behavior: "smooth",
    });
  }
};

const updateScrollButtons = () => {
  if (scrollerRef.value) {
    const { scrollLeft, scrollWidth, clientWidth } = scrollerRef.value;
    canScrollLeft.value = scrollLeft > 0;
    canScrollRight.value = scrollLeft < scrollWidth - clientWidth - 1;
  }
};

onMounted(async () => {
  // Wait for the next tick to ensure the DOM is updated
  await nextTick();
  updateScrollButtons();
});
</script>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
