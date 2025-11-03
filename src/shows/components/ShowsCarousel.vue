<template>
  <HorizontalScroller
    :title="title"
    :scroll-amount="300"
    container-class="pb-4 h-[500px]"
    ref="horizontalScrollerRef"
  >
    <div
      v-if="shows.length"
      class="relative"
      :style="{
        width: `${rowVirtualizer.getTotalSize()}px`,
        height: '100%',
      }"
    >
      <div
        v-for="virtualItem in rowVirtualizer.getVirtualItems()"
        :key="virtualItem.key.toString()"
        class="absolute top-0 left-0"
        :style="{
          height: '100%',
          width: `${virtualItem.size}px`,
          transform: `translateX(${virtualItem.start}px)`,
        }"
      >
        <div class="flex-none w-full h-full p-2">
          <ShowCard :show="shows[virtualItem.index]" />
        </div>
      </div>
    </div>
  </HorizontalScroller>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useVirtualizer } from "@tanstack/vue-virtual";
import HorizontalScroller from "@/shared/components/HorizontalScroller.vue";

import ShowCard from "./ShowCard.vue";
import type { Show } from "../types";

interface Props {
  title: string;
  shows: Show[];
}

const props = defineProps<Props>();

const horizontalScrollerRef = ref<{ scrollerRef: HTMLElement } | null>(null);

const parentRef = computed(() => horizontalScrollerRef.value?.scrollerRef);

const rowVirtualizer = useVirtualizer({
  count: props.shows.length,
  getScrollElement: () => parentRef.value || null,
  estimateSize: () => 240,
  horizontal: true,
  overscan: 5,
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
