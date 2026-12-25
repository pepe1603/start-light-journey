<script setup lang="ts">
import { contenido } from '~/content'

const flores = contenido.herbario
const actual = ref(0)
const flor = computed(() => flores[actual.value]!)
const x = ref(0)
const giro = ref(0)
const arrastrando = ref(false)
let inicio = 0
let ultimoX = 0
let ultimoT = 0

const pasar = (paso: number) => { actual.value = (actual.value + paso + flores.length) % flores.length }

function agarrar(e: PointerEvent) {
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  arrastrando.value = true
  inicio = ultimoX = e.clientX
  ultimoT = e.timeStamp
}

function mover(e: PointerEvent) {
  if (!arrastrando.value) return
  x.value = e.clientX - inicio
  const velocidad = (e.clientX - ultimoX) / Math.max(1, e.timeStamp - ultimoT) // px/ms
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches
  giro.value = reducido ? 0 : Math.max(-14, Math.min(14, velocidad * 8))
  ultimoX = e.clientX
  ultimoT = e.timeStamp
}

function soltar(cancelado = false) {
  if (!arrastrando.value) return
  if (!cancelado && Math.abs(x.value) > 70) pasar(x.value < 0 ? 1 : -1)
  arrastrando.value = false
  x.value = giro.value = 0
}
</script>

<template>
  <section class="px-6 py-20 text-center" aria-labelledby="titulo-herbario">
    <h2 id="titulo-herbario" v-revelar class="font-serif text-4xl italic text-rosa-hondo md:text-5xl">Un herbario tuyo</h2>
    <p class="mt-3">Desliza la hoja o usa las flechas.</p>

    <div v-revelar class="mx-auto mt-10 max-w-sm" @keydown.left.prevent="pasar(-1)" @keydown.right.prevent="pasar(1)">
      <div
        class="cursor-grab touch-pan-y select-none bg-calido px-8 py-12 shadow-xl shadow-rosa-hondo/10 active:cursor-grabbing"
        :class="{ 'transition-[translate,rotate] duration-500 ease-resorte': !arrastrando }"
        :style="{ translate: `${x}px 0`, rotate: `${giro}deg` }"
        @pointerdown="agarrar" @pointermove="mover" @pointerup="soltar()" @pointercancel="soltar(true)"
      >
        <div :key="actual" class="animate-zoom-in" aria-live="polite" aria-atomic="true">
          <FlorSvg :petalos="flor.petalos" :color="flor.color" class="mx-auto w-40" />
          <h3 class="mt-8 font-serif text-3xl italic">{{ flor.flor }}</h3>
          <p class="mt-3 text-balance text-lg">{{ flor.nota }}</p>
        </div>
      </div>

      <div class="mt-8 flex items-center justify-center gap-8">
        <button type="button" class="size-12 rounded-full border border-rosa text-xl transition-colors hover:bg-rosa/30" aria-label="Flor anterior" @click="pasar(-1)">‹</button>
        <span class="tabular-nums">{{ actual + 1 }} de {{ flores.length }}</span>
        <button type="button" class="size-12 rounded-full border border-rosa text-xl transition-colors hover:bg-rosa/30" aria-label="Flor siguiente" @click="pasar(1)">›</button>
      </div>
    </div>
  </section>
</template>
