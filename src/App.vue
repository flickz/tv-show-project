<template>
  <AppHeader />
  <router-view />
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import AppHeader from "@/layout/AppHeader.vue";

import { useTheme } from "@/shared/composables/useTheme";
import { useLanguage } from "@/shared/composables/useLanguage";

const { initializeTheme } = useTheme();
const { initializeLanguage } = useLanguage();

onMounted(() => {
  initializeTheme();
  initializeLanguage();
});
</script>
