<script setup lang="ts">
import { contenido } from '~/content'

const { foto, descripcion, pie } = contenido.momento
const estado = ref<'cargando' | 'lista' | 'error'>('cargando')
const imagen = ref<HTMLImageElement>()

// Si la foto cargó antes de hidratar, el evento load ya pasó.
onMounted(() => {
  if (imagen.value?.complete) estado.value = imagen.value.naturalWidth ? 'lista' : 'error'
})
</script>

<template>
  <section class="px-6 py-20">
    <figure v-revelar class="mx-auto max-w-md">
      <div class="relative aspect-4/5 overflow-hidden rounded-t-full bg-rosa/30" :class="{ 'animate-pulse': estado === 'cargando' }">
        <img
          ref="imagen" :src="foto" :alt="descripcion"
          class="size-full object-cover transition duration-1000"
          :class="estado === 'lista' ? 'scale-100 opacity-100' : 'scale-105 opacity-0'"
          @load="estado = 'lista'" @error="estado = 'error'"
        >
        <p v-if="estado === 'error'" role="alert" class="absolute inset-0 grid place-items-center p-8 text-center">
          No se pudo cargar la foto. Recarga la página para intentarlo otra vez.
        </p>
      </div>
      <figcaption class="mt-6 text-center font-serif text-3xl italic">{{ pie }}</figcaption>
    </figure>
  </section>
</template>
