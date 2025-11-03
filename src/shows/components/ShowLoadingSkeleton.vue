<template>
  <div
    class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
  >
    <div
      v-for="i in count"
      :key="i"
      class="card overflow-hidden animate-pulse h-full flex flex-col"
    >
      <div
        class="aspect-[3/4] bg-surface-700 loading-shimmer flex-shrink-0"
      ></div>
      <div class="p-4 space-y-3 flex-grow flex flex-col">
        <div
          class="h-4 bg-surface-700 rounded loading-shimmer flex-shrink-0"
        ></div>
        <div
          class="h-3 bg-surface-700 rounded w-3/4 loading-shimmer flex-shrink-0"
        ></div>
        <div class="flex space-x-2 flex-shrink-0">
          <div
            class="h-6 bg-surface-700 rounded-full w-16 loading-shimmer"
          ></div>
          <div
            class="h-6 bg-surface-700 rounded-full w-20 loading-shimmer"
          ></div>
        </div>
        <div class="flex-grow"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  count?: number;
}

withDefaults(defineProps<Props>(), {
  count: 12,
});
</script>
