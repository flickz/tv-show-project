<template>
  <header
    class="sticky top-0 z-50 bg-surface-900/95 backdrop-blur-sm border-b border-border-primary"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2 group">
          <div
            class="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200"
          >
            <Tv class="w-5 h-5 text-white" />
          </div>
          <span
            class="text-xl font-bold text-content-primary group-hover:text-primary-400 transition-colors duration-200"
          >
            {{ $t("navigation.showHub") }}
          </span>
        </router-link>

        <!-- Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <router-link
            to="/"
            class="text-content-secondary hover:text-content-primary transition-colors duration-200 font-medium"
            active-class="text-primary-400"
            data-testid="home-link"
          >
            {{ $t("navigation.home") }}
          </router-link>
          <router-link
            to="/search"
            class="text-content-secondary hover:text-content-primary transition-colors duration-200 font-medium"
            active-class="text-primary-400"
            data-testid="search-link"
          >
            {{ $t("navigation.search") }}
          </router-link>
        </nav>

        <div class="flex items-center space-x-4">
          <!-- Language Toggle -->
          <LanguageDropdown />

          <!-- Theme Toggle -->
          <button
            @click="toggleTheme"
            class="p-2 text-content-secondary hover:text-content-primary hover:bg-surface-800 rounded-lg transition-all duration-200"
            :title="
              isDark ? $t('theme.switchToLight') : $t('theme.switchToDark')
            "
          >
            <Sun v-if="isDark" class="w-5 h-5" />
            <Moon v-else class="w-5 h-5" />
          </button>

          <router-link
            to="/search"
            class="md:hidden p-2 text-content-secondary hover:text-content-primary hover:bg-surface-800 rounded-lg transition-all duration-200"
          >
            <Search class="w-5 h-5" />
          </router-link>

          <!-- Quick Search (Desktop) -->
          <div class="hidden md:block relative">
            <div class="relative">
              <Search
                class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-content-tertiary"
              />
              <input
                v-model="quickSearchQuery"
                @keyup.enter="performQuickSearch"
                type="text"
                :placeholder="$t('search.placeholder')"
                class="input-field pl-10 pr-4 py-2 w-64 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Tv, Sun, Moon, Search } from "lucide-vue-next";
import LanguageDropdown from "@/shared/components/LanguageDropdown.vue";

import { useTheme } from "@/shared/composables/useTheme";

const router = useRouter();
const quickSearchQuery = ref("");

const { isDark, toggleTheme } = useTheme();

const performQuickSearch = () => {
  if (quickSearchQuery.value.trim()) {
    router.push({
      name: "Search",
      query: { q: quickSearchQuery.value.trim() },
    });
    quickSearchQuery.value = "";
  }
};
</script>
