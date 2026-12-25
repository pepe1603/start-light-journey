<script setup lang="ts">
import { contenido } from '~/content'
</script>

<template>
  <section id="detalles" class="mx-auto max-w-5xl space-y-28 px-6 py-20 md:space-y-40" aria-labelledby="titulo-detalles">
    <h2 id="titulo-detalles" class="sr-only">Cosas que admiro de ti</h2>
    <div
      v-for="(texto, i) in contenido.detalles" :key="texto" v-revelar
      class="group max-w-md" :class="['mr-auto', 'ml-auto text-right', 'mx-auto text-center'][i % 3]"
    >
      <span class="inline-block text-2xl text-dorado transition-transform duration-500 ease-resorte group-hover:scale-150 group-hover:rotate-90" aria-hidden="true">✦</span>
      <p class="mt-3 text-balance font-serif text-4xl leading-tight md:text-5xl">{{ texto }}</p>
    </div>
  </section>
</template>
