<template>
  <div class="relative">
    <button
      @click="toggleDropdown"
      class="p-2 text-content-secondary hover:text-content-primary hover:bg-surface-800 rounded-lg transition-all duration-200 flex items-center space-x-1"
      :title="$t('language.switchLanguage')"
    >
      <Globe class="w-5 h-5" />
      <span class="sm:inline text-sm font-medium uppercase">
        {{ selectedLanguage }}
      </span>
      <ChevronDown class="w-3 h-3" />
    </button>

    <!-- Language Dropdown -->
    <div
      v-if="showDropdown"
      class="absolute right-0 top-full mt-2 bg-surface-800 border border-border-primary rounded-lg shadow-lg py-2 min-w-[120px] z-50"
      data-testid="language-list"
    >
      <button
        v-for="language in Object.values(supportedLanguages)"
        :key="language.code"
        @click="handleLanguageChange(language.code)"
        :class="[
          'w-full px-4 py-2 text-left text-sm transition-colors duration-200 flex items-center space-x-2',
          language.code === selectedLanguage
            ? 'text-primary-400 bg-primary-600/10'
            : 'text-content-secondary hover:text-content-primary hover:bg-surface-700',
        ]"
      >
        <span>{{ language.flag }}</span>
        <span>{{ language.name }}</span>
      </button>
    </div>

    <!-- Click outside to close dropdown -->
    <div
      v-if="showDropdown"
      @click="showDropdown = false"
      class="fixed inset-0 z-40"
      data-testid="click-outside-overlay"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { supportedLanguages } from "@/locales";
import { Globe, ChevronDown } from "lucide-vue-next";
import { useLanguage } from "@/shared/composables/useLanguage";

const showDropdown = ref(false);

const { selectedLanguage, setLanguage } = useLanguage();

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const handleLanguageChange = (newLanguage: string) => {
  setLanguage(newLanguage);
  showDropdown.value = false;
};
</script>
