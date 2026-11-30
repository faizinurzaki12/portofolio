import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'portfolio-theme'

function getInitialTheme() {
  const fromDom = document.documentElement.getAttribute('data-theme')
  if (fromDom === 'dark' || fromDom === 'light') return fromDom

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch (e) {}

  // Default Update 6: tema gelap, kecuali pengguna sudah menyimpan preferensi lain.
  return 'dark'
}

const theme = ref(getInitialTheme())
const isDark = computed(() => theme.value === 'dark')

function applyTheme(value) {
  document.documentElement.setAttribute('data-theme', value)
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch (e) {}
}

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

function initTheme() {
  applyTheme(theme.value)
}

watch(theme, applyTheme)

export { initTheme, toggleTheme }

export function useTheme() {
  return { theme, isDark, toggleTheme, initTheme }
}
