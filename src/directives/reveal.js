// v-reveal — adds .reveal + .is-visible when the element scrolls into view.
// Usage:
//   v-reveal                    (default, no delay)
//   v-reveal="{ delay: 120 }"   (stagger in ms)
export const reveal = {
  mounted(el, binding) {
    el.classList.add('reveal')

    const delay = binding?.value?.delay ?? 0
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -80px 0px' }
    )
    observer.observe(el)
    el.__revealObserver = observer
  },
  unmounted(el) {
    el.__revealObserver?.disconnect()
  }
}
