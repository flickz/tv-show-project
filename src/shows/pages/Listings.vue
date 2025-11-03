<template>
  <div class="min-h-screen bg-dark-900">
    <!-- Hero Section -->
    <section
      class="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-surface-900"
    >
      <div
        class="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-surface-900 to-surface-900"
      ></div>
      <div class="relative max-w-7xl mx-auto text-center">
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-bold text-content-primary mb-6 animate-fade-in"
        >
          {{ $t("home.title") }}
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600"
          >
            {{ $t("home.titleHighlight") }}
          </span>
        </h1>
        <p
          class="text-xl text-content-secondary mb-8 max-w-3xl mx-auto animate-slide-up"
        >
          {{ $t("home.subtitle") }}
        </p>
        <router-link
          to="/search"
          class="btn-primary text-lg px-8 py-3 inline-flex items-center space-x-2 animate-slide-up"
        >
          <Search class="w-5 h-5" />
          <span>{{ $t("home.startExploring") }}</span>
        </router-link>
      </div>
    </section>

    <!-- Genre Tabs (Fixed) -->
    <GenreTabs
      v-if="!isLoading && !error && Object.keys(genres).length > 0"
      :genres="genres"
      :active-genre="activeGenre"
      @scroll-to-genre="handleScrollToGenre"
    />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <!-- Page Header -->
      <div class="text-center mb-8 pt-8">
        <h2 class="text-3xl font-bold text-content-primary mb-2">
          {{ $t("home.page") }} {{ currentPage + 1 }}
        </h2>
        <p class="text-content-tertiary">{{ $t("home.browseByGenre") }}</p>
      </div>

      <!-- Initial Loading State -->
      <div v-if="isLoading" class="space-y-12">
        <div class="animate-pulse">
          <div class="h-8 bg-surface-700 rounded w-48 mb-6"></div>
          <ShowLoadingSkeleton :count="12" />
        </div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-20">
        <div
          data-testid="error-message"
          class="bg-red-900/20 border border-red-800 rounded-lg p-6 max-w-md mx-auto"
        >
          <AlertCircle class="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h3 class="text-lg font-semibold text-red-400 mb-2">
            {{ $t("common.error") }}
          </h3>
          <p class="text-red-300 mb-4">{{ "Test error" }}</p>
          <button @click="handleRetry" class="btn-primary">
            {{ $t("common.retry") }}
          </button>
        </div>
      </div>

      <div v-else class="space-y-12">
        <!-- Genre Sections -->
        <section
          v-for="genre in Object.keys(genres)"
          :key="genre"
          :ref="(el: any) => setGenreRef(genre, el)"
          :id="genre"
          class="animate-fade-in scroll-mt-52"
        >
          <ShowsCarousel
            :title="`${genre} (${genres[genre].length})`"
            :shows="genres[genre].map((id) => showsById[id])"
          />
        </section>

        <!-- Empty State -->
        <div
          v-if="showsCount === 0"
          data-testid="empty-state"
          class="text-center py-20"
        >
          <div class="bg-surface-800 rounded-lg p-8 max-w-md mx-auto">
            <Tv class="w-16 h-16 text-content-tertiary mx-auto mb-4" />
            <h3 class="text-xl font-semibold text-content-primary mb-2">
              {{ $t("home.noShows") }}
            </h3>
            <p class="text-content-tertiary">
              {{ $t("home.noShowsMessage") }}
            </p>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div class="mt-16 space-y-8">
        <Pagination :current-page="currentPage" :total-pages="totalPages" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { Search } from "lucide-vue-next";

import GenreTabs from "../components/GenreTabs.vue";
import ShowLoadingSkeleton from "../components/ShowLoadingSkeleton.vue";
import ShowsCarousel from "../components/ShowsCarousel.vue";
import Pagination from "../components/Pagination.vue";

import { useShows } from "../composables/useShows";

const props = defineProps<{
  page: number;
}>();

const activeGenre = ref<string | null>(null);
const genreSections = ref<Record<string, HTMLElement>>({});
const currentPage = ref(props.page);

const { showsCount, showsById, genres, isLoading, error, refetch, totalPages } =
  useShows(currentPage);

const handleScrollToGenre = (genreName: string) => {
  const element = genreSections.value[genreName];
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

const handleRetry = () => {
  refetch();
};

const setGenreRef = (genreName: string, el: HTMLElement | null) => {
  if (el) {
    genreSections.value[genreName] = el;
  }
};

watch(
  () => props.page,
  (newPage) => {
    currentPage.value = newPage;
  }
);
</script>
