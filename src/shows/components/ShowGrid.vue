<template>
  <div
    class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
  >
    <div v-for="show in shows" :key="show.id" class="animate-fade-in h-full">
      <ShowCard :show="show" />
    </div>
  </div>
</template>

<script setup lang="ts">
import ShowCard from "./ShowCard.vue";
import type { Show } from "../types";

interface Props {
  shows: Show[];
}

defineProps<Props>();
</script>
