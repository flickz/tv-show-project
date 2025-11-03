<template>
  <div class="space-y-8">
    <!-- Page Navigation -->
    <div class="flex items-center justify-center space-x-4">
      <router-link
        :to="{ query: { page: 0 } }"
        :class="[
          'p-2 rounded-lg transition-all duration-200',
          currentPage === 0
            ? 'bg-surface-700 opacity-50 cursor-not-allowed pointer-events-none'
            : 'bg-surface-700 hover:bg-surface-600',
        ]"
        :title="$t('home.firstPage')"
      >
        <ChevronsLeft class="w-5 h-5 text-content-primary" />
      </router-link>

      <router-link
        :to="{ query: { page: Math.max(0, currentPage - 1) } }"
        :class="[
          'p-2 rounded-lg transition-all duration-200',
          currentPage === 0
            ? 'bg-surface-700 opacity-50 cursor-not-allowed pointer-events-none'
            : 'bg-surface-700 hover:bg-surface-600',
        ]"
        :title="$t('home.previousPage')"
      >
        <ChevronLeft class="w-5 h-5 text-content-primary" />
      </router-link>

      <!-- Page Numbers -->
      <div class="flex items-center space-x-2">
        <router-link
          v-for="page in visiblePages"
          :key="page"
          :to="{ query: { page } }"
          :class="[
            'px-4 py-2 rounded-lg transition-all duration-200 font-medium',
            page === currentPage
              ? 'bg-primary-600 text-white'
              : 'bg-surface-700 text-content-secondary hover:text-content-primary hover:bg-surface-600',
          ]"
        >
          {{ page + 1 }}
        </router-link>
      </div>

      <router-link
        :to="{ query: { page: Math.min(totalPages - 1, currentPage + 1) } }"
        :class="[
          'p-2 rounded-lg transition-all duration-200',
          currentPage >= totalPages - 1
            ? 'bg-surface-700 opacity-50 cursor-not-allowed pointer-events-none'
            : 'bg-surface-700 hover:bg-surface-600',
        ]"
        :title="$t('home.nextPage')"
      >
        <ChevronRight class="w-5 h-5 text-content-primary" />
      </router-link>

      <router-link
        :to="{ query: { page: totalPages - 1 } }"
        :class="[
          'p-2 rounded-lg transition-all duration-200',
          currentPage >= totalPages - 1
            ? 'bg-surface-700 opacity-50 cursor-not-allowed pointer-events-none'
            : 'bg-surface-700 hover:bg-surface-600',
        ]"
        :title="$t('home.lastPage')"
      >
        <ChevronsRight class="w-5 h-5 text-content-primary" />
      </router-link>
    </div>

    <!-- Page Info and Jump -->
    <div
      class="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8"
    >
      <div class="text-center text-content-tertiary">
        {{ $t("home.page") }} {{ currentPage + 1 }}
        {{ $t("common.of", { total: totalPages }) }} •
        {{ $t("home.showsPerPage") }}
      </div>

      <!-- Jump to Page -->
      <div class="flex items-center space-x-2">
        <label class="text-sm text-content-tertiary">{{
          $t("home.jumpTo")
        }}</label>
        <input
          v-model.number="jumpToPageInput"
          @keyup.enter="jumpToPage"
          type="number"
          :min="1"
          :max="totalPages"
          class="input-field w-20 text-sm py-1 px-2"
          :placeholder="$t('home.page')"
        />
        <button
          @click="jumpToPage"
          class="btn-primary text-sm px-3 py-1 cursor-pointer"
        >
          {{ $t("home.go") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-vue-next";

interface Props {
  currentPage: number;
  totalPages: number;
}

const props = defineProps<Props>();
const router = useRouter();

const jumpToPageInput = ref<number>();

const jumpToPage = () => {
  if (
    jumpToPageInput.value &&
    jumpToPageInput.value >= 1 &&
    jumpToPageInput.value <= props.totalPages
  ) {
    const targetPage = jumpToPageInput.value - 1; // Convert to 0-based index
    router.push({ query: { page: targetPage } });
    jumpToPageInput.value = undefined;
  }
};

// Show a range of pages around the current page
const visiblePages = computed(() => {
  const range = 2; // Show 2 pages before and after current page
  const start = Math.max(0, props.currentPage - range);
  const end = Math.min(props.totalPages - 1, props.currentPage + range);

  const pages = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
});
</script>
