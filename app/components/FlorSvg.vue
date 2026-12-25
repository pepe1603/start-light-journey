<script setup lang="ts">
withDefaults(defineProps<{ petalos?: number, color?: string }>(), { petalos: 6, color: 'var(--color-rosa)' })
</script>

<template>
  <svg viewBox="-60 -60 120 120" aria-hidden="true">
    <ellipse
      v-for="i in petalos" :key="i"
      cy="-28" :rx="Math.min(18, 90 / petalos)" ry="27"
      :fill="color" fill-opacity="0.85" stroke="var(--color-rosa-hondo)" stroke-width="0.6"
      :transform="`rotate(${(360 / petalos) * i})`"
    />
    <circle r="10" fill="var(--color-dorado)" />
  </svg>
</template>
