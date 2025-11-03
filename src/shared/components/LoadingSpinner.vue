<template>
  <div class="flex items-center justify-center p-8">
    <div class="relative">
      <div
        class="w-12 h-12 border-4 border-surface-600 border-t-primary-500 rounded-full animate-spin"
      ></div>
      <div
        class="absolute inset-0 w-12 h-12 border-4 border-transparent border-r-primary-400 rounded-full animate-spin animation-delay-150"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.animation-delay-150 {
  animation-delay: 150ms;
}
</style>
