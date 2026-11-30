let active = false
let frame = null
let onScroll = null

function update() {
  frame = null
  const y = window.scrollY || window.pageYOffset || 0
  const max = document.documentElement.scrollHeight - window.innerHeight

  document.documentElement.style.setProperty('--scroll-y', `${y}px`)
  document.documentElement.style.setProperty('--scroll-progress', max > 0 ? String(Math.min(1, y / max)) : '0')
}

function requestUpdate() {
  if (frame !== null) return
  frame = window.requestAnimationFrame(update)
}

export function initParallax() {
  if (active || typeof window === 'undefined') return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.documentElement.setAttribute('data-parallax', reduced ? 'off' : 'on')

  if (reduced) {
    update()
    return
  }

  active = true
  onScroll = requestUpdate
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  update()
}

export function destroyParallax() {
  if (!active) return
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame !== null) window.cancelAnimationFrame(frame)
  frame = null
  onScroll = null
  active = false
}
