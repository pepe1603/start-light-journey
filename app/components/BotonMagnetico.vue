<script setup lang="ts">
const boton = ref<HTMLElement>()
const desplazamiento = ref('0px 0px')

function acercar(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const r = boton.value!.getBoundingClientRect()
  desplazamiento.value = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`
}
</script>

<template>
  <!-- El área que atrae es el contenedor, para que el botón no huya de su propio cursor -->
  <div class="inline-block p-6" @pointermove="acercar" @pointerleave="desplazamiento = '0px 0px'">
    <a
      ref="boton"
      class="inline-block rounded-full border border-rosa-hondo px-8 py-3 tracking-wide text-rosa-hondo transition-[translate,background-color,color] duration-300 ease-out hover:bg-rosa-hondo hover:text-calido"
      :style="{ translate: desplazamiento }"
    ><slot /></a>
  </div>
</template>
