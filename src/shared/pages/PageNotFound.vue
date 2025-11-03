<template>
  <div class="flex flex-col items-center justify-center h-screen">
    <h1 class="text-4xl font-bold">{{ $t("common.pageNotFound") }}</h1>
    <p class="text-lg">{{ $t("common.pageNotFoundDescription") }}</p>
    <router-link to="/" class="text-blue-500">{{
      $t("common.goHome")
    }}</router-link>
  </div>
</template>

<script lang="ts">
export default {
  name: "PageNotFound",
};
</script>
