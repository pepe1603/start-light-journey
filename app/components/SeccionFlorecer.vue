<script setup lang="ts">
import { contenido } from '~/content'

const DURACION = 1800
const { invitacion, boton, mensaje, firma } = contenido.final
const progreso = ref(0)
const abierta = ref(false)
const texto = ref<HTMLElement>()
const control = ref<HTMLButtonElement>()
let cuadro = 0
let manual = false

function empezar() {
  manual = true
  cancelAnimationFrame(cuadro)
  const desde = performance.now()
  const avanzar = (ahora: number) => {
    progreso.value = Math.max(0, Math.min(1, (ahora - desde) / DURACION))
    if (progreso.value < 1) cuadro = requestAnimationFrame(avanzar)
    else florecer()
  }
  cuadro = requestAnimationFrame(avanzar)
}

function soltar() {
  cancelAnimationFrame(cuadro)
  if (!abierta.value) progreso.value = 0
}

// Los lectores de pantalla solo envían "click": sin pulsación previa, se abre directamente.
function activar(e: MouseEvent) {
  if (e.detail === 0 && !manual) florecer()
  manual = false
}

async function florecer() {
  abierta.value = true
  progreso.value = 1
  navigator.vibrate?.(30)
  await nextTick()
  texto.value?.focus({ preventScroll: true })
}

async function cerrar() {
  abierta.value = manual = false
  progreso.value = 0
  await nextTick()
  control.value?.focus()
}

onBeforeUnmount(() => cancelAnimationFrame(cuadro))
</script>

<template>
  <section class="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
    <h2 v-revelar class="font-serif text-4xl italic text-rosa-hondo md:text-5xl">{{ invitacion }}</h2>

    <div class="relative mt-10 size-64" aria-hidden="true">
      <div
        class="absolute inset-0 rounded-full bg-radial from-dorado/50 to-transparent to-70%"
        :style="{ opacity: progreso, scale: 0.6 + progreso * 0.8 }"
      />
      <FlorSvg
        :petalos="8" color="var(--color-rosa)" class="absolute inset-0 size-full transition-[scale,rotate,opacity] duration-1000 ease-resorte"
        :class="abierta ? 'rotate-45 opacity-100' : 'scale-25 opacity-0'"
      />
      <!-- El capullo cerrado, que se hincha mientras se mantiene presionado -->
      <svg
        viewBox="-60 -60 120 120" class="absolute inset-0 size-full transition-opacity duration-500"
        :class="{ 'opacity-0': abierta }" :style="{ scale: 1 + progreso * 0.35 }"
      >
        <path d="M0 14V58" stroke="var(--color-dorado)" stroke-width="1.5" />
        <path d="M0 -34C20 -18 24 8 0 18C-24 8 -20 -18 0 -34Z" fill="var(--color-rosa)" stroke="var(--color-rosa-hondo)" stroke-width="0.8" />
        <path d="M0 -26C-10 -10 -8 8 0 18C12 6 12 -10 0 -26M-19 -2C-18 14 -8 20 0 20S18 14 19 -2C10 6 6 12 0 14C-6 12 -10 6 -19 -2Z" fill="none" stroke="var(--color-rosa-hondo)" stroke-width="0.8" />
      </svg>
    </div>

    <div v-if="abierta" class="mt-10">
      <p ref="texto" tabindex="-1" class="mx-auto max-w-md animate-blurred-fade-in text-balance outline-none font-serif text-3xl leading-snug animate-delay-500 md:text-4xl">{{ mensaje }}</p>
      <p class="mt-4 animate-fade-in animate-delay-1000">{{ firma }}</p>
      <button type="button" class="mt-8 px-4 py-3 underline underline-offset-4" @click="cerrar">Volver a cerrarla</button>

      <div class="pointer-events-none fixed inset-0 overflow-hidden motion-reduce:hidden" aria-hidden="true">
        <span
          v-for="i in 28" :key="i"
          class="absolute top-0 h-4 w-3 rounded-[100%_0_100%_0] animate-[caer_6s_linear_both]"
          :class="i % 7 === 0 ? 'bg-dorado' : 'bg-rosa'"
          :style="{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.35}s`, '--deriva': `${(i % 5) * 30 - 60}px` }"
        />
      </div>
    </div>

    <template v-else>
      <button
        ref="control" type="button" aria-describedby="ayuda-flor"
        class="relative mt-10 touch-none select-none overflow-hidden rounded-full border border-rosa-hondo px-10 py-4 text-lg [-webkit-touch-callout:none]"
        @pointerdown="$event.button === 0 && empezar()" @pointerup="soltar" @pointerleave="soltar" @pointercancel="soltar"
        @keydown.space.enter.prevent="$event.repeat || empezar()" @keyup.space.enter.prevent="soltar"
        @blur="soltar" @contextmenu.prevent @click="activar"
      >
        <span class="absolute inset-0 origin-left bg-rosa/60" :style="{ scale: `${progreso} 1` }" aria-hidden="true" />
        <span class="relative">{{ boton }}</span>
      </button>
      <p id="ayuda-flor" class="mt-3 text-sm">Sin soltar, hasta que se abra.</p>
    </template>
  </section>
</template>
