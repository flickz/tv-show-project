<template>
  <router-link
    class="group cursor-pointer transform transition-all duration-300 hover:scale-105 h-full"
    :to="{
      name: 'ShowDetails',
      params: { id: show.id.toString() },
    }"
  >
    <div class="card overflow-hidden h-full flex flex-col">
      <!-- Image -->
      <div class="relative aspect-[3/4] overflow-hidden flex-shrink-0">
        <img
          v-if="show.image"
          :src="show.image.medium"
          :alt="show.name"
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div
          v-else
          class="w-full h-full bg-surface-700 flex items-center justify-center"
          data-testid="image-placeholder"
        >
          <ImageIcon class="w-12 h-12 text-content-tertiary" />
        </div>

        <!-- Rating Badge -->
        <div
          v-if="show.rating?.average"
          class="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium flex items-center space-x-1"
          data-testid="rating-badge"
        >
          <Star class="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span>{{ show.rating.average.toFixed(1) }}</span>
        </div>

        <!-- Overlay -->
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <!-- Play Button -->
        <div
          class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div
            class="bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-full transform scale-75 group-hover:scale-100 transition-transform duration-300"
          >
            <Play class="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="p-4 flex flex-col flex-grow min-h-0">
        <h3
          class="font-semibold text-content-primary text-lg mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors duration-200 flex-shrink-0"
        >
          {{ show.name }}
        </h3>

        <div
          class="flex items-center justify-between text-sm text-content-secondary mb-2 flex-shrink-0"
        >
          <span v-if="show.premiered">{{
            new Date(show.premiered).getFullYear()
          }}</span>
          <span v-if="show.status" class="capitalize">{{
            show.status.toLowerCase()
          }}</span>
        </div>

        <!-- Genres -->
        <div class="flex flex-wrap gap-1 mb-3 flex-shrink-0">
          <span
            v-for="genre in show.genres?.slice(0, 2)"
            :key="genre"
            class="px-2 py-1 bg-surface-700 text-content-secondary text-xs rounded-full"
            data-testid="genre-tag"
          >
            {{ genre }}
          </span>
        </div>

        <!-- Summary Preview -->
        <div class="flex-grow overflow-hidden">
          <p
            v-if="show.summary"
            class="text-content-tertiary text-sm line-clamp-3"
            v-html="stripHtml(show.summary)"
          />
        </div>
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import { Play, Star, ImageIcon } from "lucide-vue-next";
import type { Show } from "../types";

interface Props {
  show: Show;
}

defineProps<Props>();

const stripHtml = (html: string): string => {
  return html.replace(/<[^>]*>/g, "");
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
