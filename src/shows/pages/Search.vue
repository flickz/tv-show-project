<template>
  <div class="min-h-screen bg-surface-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Search Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-content-primary mb-4">
          {{ $t("search.title") }}
        </h1>
        <p class="text-content-secondary text-lg">
          {{ $t("search.subtitle") }}
        </p>
      </div>

      <!-- Search Input -->
      <div class="max-w-2xl mx-auto mb-12">
        <div class="relative">
          <Search
            class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-content-tertiary"
          />
          <input
            v-model="searchInput"
            @input="handleSearch"
            @keyup.enter="performSearch"
            type="text"
            :placeholder="$t('search.inputPlaceholder')"
            class="input-field w-full pl-12 pr-12 py-4 text-lg"
            autofocus
          />
          <button
            v-if="hasQuery"
            @click="clearSearch"
            data-testid="clear-search-button"
            class="absolute right-4 top-1/2 transform -translate-y-1/2 text-content-tertiary hover:text-content-primary transition-colors duration-200"
          >
            <X class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Search Results -->
      <div v-if="hasQuery" data-testid="search-results-container">
        <!-- Loading -->
        <div
          v-if="loading"
          data-testid="loading-indicator"
          class="text-center py-12"
        >
          <LoadingSpinner />
          <p class="text-content-tertiary mt-4">
            {{ $t("search.searching", { query: searchQuery }) }}
          </p>
        </div>

        <!-- Error -->
        <div
          v-else-if="error"
          data-testid="error-message"
          class="text-center py-12"
        >
          <div
            class="bg-red-900/20 border border-red-800 rounded-lg p-6 max-w-md mx-auto"
          >
            <AlertCircle class="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 class="text-lg font-semibold text-red-400 mb-2">
              {{ $t("search.searchFailed") }}
            </h3>
            <p class="text-red-300 mb-4">{{ error }}</p>
            <button @click="performSearch" class="btn-primary">
              {{ $t("search.tryAgain") }}
            </button>
          </div>
        </div>

        <!-- Results -->
        <div v-else>
          <!-- Results Header -->
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-content-primary">
              {{ $t("search.searchResults") }}
              <span
                v-if="hasResults"
                class="text-content-tertiary font-normal text-lg ml-2"
              >
                ({{ searchResults.length }} {{ $t("search.found") }})
              </span>
            </h2>
            <button
              @click="clearSearch"
              class="btn-secondary flex items-center space-x-2"
            >
              <X class="w-4 h-4" />
              <span>{{ $t("search.clear") }}</span>
            </button>
          </div>

          <!-- No Results -->
          <div
            v-if="!hasResults"
            data-testid="no-results-message"
            class="text-center py-20"
          >
            <div class="bg-surface-800 rounded-lg p-8 max-w-md mx-auto">
              <SearchIcon
                class="w-16 h-16 text-content-tertiary mx-auto mb-4"
              />
              <h3 class="text-xl font-semibold text-content-primary mb-2">
                {{ $t("search.noResults") }}
              </h3>
              <p class="text-content-tertiary mb-4">
                {{ $t("search.noResultsMessage", { query: searchQuery }) }}
              </p>
              <button @click="clearSearch" class="btn-primary">
                {{ $t("search.clearSearch") }}
              </button>
            </div>
          </div>

          <!-- Results Grid -->
          <ShowGrid v-else :shows="searchResults" />
        </div>
      </div>

      <!-- Default State -->
      <div v-else data-testid="start-search-message" class="text-center py-20">
        <div class="bg-surface-800 rounded-lg p-8 max-w-md mx-auto">
          <Search class="w-16 h-16 text-content-tertiary mx-auto mb-4" />
          <h3 class="text-xl font-semibold text-content-primary mb-2">
            {{ $t("search.startSearch") }}
          </h3>
          <p class="text-content-tertiary">
            {{ $t("search.startSearchMessage") }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Search, X, AlertCircle, Search as SearchIcon } from "lucide-vue-next";
import debounce from "lodash.debounce";
import LoadingSpinner from "../../shared/components/LoadingSpinner.vue";
import ShowGrid from "../components/ShowGrid.vue";
import { useSearch } from "../composables/useSearch";

const route = useRoute();
const router = useRouter();
const searchInput = ref("");

const {
  searchQuery,
  searchResults,
  loading,
  error,
  hasResults,
  hasQuery,
  searchShows,
  clearSearch: clearSearchState,
} = useSearch();

const clearSearch = () => {
  searchInput.value = "";
  clearSearchState();
  router.replace({ query: {} });
};

const performSearch = () => {
  const query = searchInput.value.trim();
  if (query) {
    searchShows(query);
    router.replace({ query: { q: query } });
  }
};

const handleSearch = debounce(() => {
  performSearch();
}, 300);

onMounted(() => {
  const query = route.query.q as string;
  if (query) {
    searchInput.value = query;
    searchShows(query);
  }
});
</script>
