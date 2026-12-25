<script setup lang="ts">
import { contenido } from '~/content'

const { saludo, frase, boton } = contenido.bienvenida
// Posiciones fijas: valores aleatorios romperían la hidratación.
const flotantes = [
  { x: '8%', y: '14%', t: 'w-10', d: '0s' },
  { x: '82%', y: '9%', t: 'w-6', d: '-2s' },
  { x: '88%', y: '62%', t: 'w-12', d: '-4s' },
  { x: '6%', y: '74%', t: 'w-7', d: '-6s' },
]
</script>

<template>
  <section class="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center">
    <FlorSvg
      v-for="(f, i) in flotantes" :key="i" :petalos="5"
      class="pointer-events-none absolute animate-[flotar_8s_ease-in-out_infinite] opacity-60" :class="f.t"
      :style="{ left: f.x, top: f.y, animationDelay: f.d }"
    />
    <h1 class="animate-blurred-fade-in font-serif text-7xl italic text-rosa-hondo md:text-9xl">{{ saludo }}</h1>
    <p class="mt-6 max-w-md animate-fade-in-up text-balance font-serif text-2xl leading-snug animate-delay-700 md:text-3xl">{{ frase }}</p>
    <div class="mt-8 animate-fade-in animate-delay-[1600ms]">
      <BotonMagnetico href="#detalles">{{ boton }}</BotonMagnetico>
    </div>
  </section>
</template>
