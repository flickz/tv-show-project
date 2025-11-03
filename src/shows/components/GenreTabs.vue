<template>
  <div
    class="sticky top-16 z-40 bg-surface-900/95 backdrop-blur-sm border-b border-border-primary py-4"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <HorizontalScroller
        :title="$t('genres.browseByGenre')"
        :scroll-amount="200"
        container-class="flex space-x-3 pb-2"
        :left-button-title="$t('genres.scrollLeft')"
        :right-button-title="$t('genres.scrollRight')"
      >
        <button
          v-for="genre in Object.keys(genres)"
          :key="genre"
          @click="scrollToGenre(genre)"
          :class="[
            'flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap',
            'bg-surface-800 text-content-secondary hover:bg-surface-700 hover:text-content-primary',
          ]"
          :data-testid="`genre-tab-${genre}`"
        >
          {{ genre }}
          <span class="ml-2 text-xs opacity-75"
            >({{ genres[genre]?.length }})</span
          >
        </button>
      </HorizontalScroller>
    </div>
  </div>
</template>

<script setup lang="ts">
import HorizontalScroller from "@/shared/components/HorizontalScroller.vue";
import type { Genre } from "../types";

interface Props {
  genres: Genre;
}

interface Emits {
  (e: "scroll-to-genre", genreName: string): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const scrollToGenre = (genreName: string) => {
  emit("scroll-to-genre", genreName);
};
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
