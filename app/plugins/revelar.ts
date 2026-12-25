// v-revelar: oculta solo lo que aún no se ve, así sin JS todo queda visible.
export default defineNuxtPlugin((nuxtApp) => {
  const observadores = new WeakMap<Element, IntersectionObserver>()

  nuxtApp.vueApp.directive('revelar', {
    mounted(el: HTMLElement) {
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.dataset.oculto = ''
      el.dataset.revelar = ''
      const observador = new IntersectionObserver(([entrada]) => {
        if (!entrada?.isIntersecting) return
        delete el.dataset.oculto
        observador.disconnect()
      }, { threshold: 0.25 })
      observador.observe(el)
      observadores.set(el, observador)
    },
    unmounted(el: HTMLElement) {
      observadores.get(el)?.disconnect()
    },
    getSSRProps: () => ({}),
  })
})
