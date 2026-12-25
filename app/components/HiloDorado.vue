<script setup lang="ts">
defineProps<{ invertido?: boolean }>()
</script>

<template>
  <div v-revelar class="hilo mx-auto h-32 w-24 md:h-44" aria-hidden="true">
    <svg viewBox="0 0 100 180" preserveAspectRatio="none" class="size-full" :class="{ '-scale-x-100': invertido }">
      <path d="M50 0C50 40 90 55 80 90S20 130 50 180" pathLength="1" fill="none" stroke="var(--color-dorado)" stroke-width="1.2" />
    </svg>
  </div>
</template>
