let observer = null
let listening = false
const pending = new Set()

function reveal(el) {
  el.classList.add('is-visible')
  pending.delete(el)
  if (observer) observer.unobserve(el)
}

function onScroll() {
  if (!pending.size) return
  const viewportHeight = window.innerHeight
  pending.forEach((el) => {
    // Elemen yang masuk viewport atau sudah terlewat saat scroll cepat.
    if (el.getBoundingClientRect().top < viewportHeight) reveal(el)
  })
}

function getObserver() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return null
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const alreadyPassed = entry.boundingClientRect.top < window.innerHeight
          if (entry.isIntersecting || alreadyPassed) reveal(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
  }
  return observer
}

function ensureScrollListener() {
  if (listening || typeof window === 'undefined') return
  window.addEventListener('scroll', onScroll, { passive: true })
  listening = true
}

export const revealDirective = {
  mounted(el) {
    // Atribut ini yang dipakai CSS untuk state awal (opacity 0 + geser ke bawah).
    el.setAttribute('data-reveal', '')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      reveal(el)
      return
    }

    pending.add(el)
    ensureScrollListener()

    const obs = getObserver()
    if (!obs) {
      reveal(el)
      return
    }
    obs.observe(el)
  },
  unmounted(el) {
    pending.delete(el)
    if (observer) observer.unobserve(el)
  },
}

export function useReveal() {
  return revealDirective
}
