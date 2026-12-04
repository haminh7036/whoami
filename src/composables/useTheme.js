import { ref } from 'vue'

const THEME_KEY = 'whoami_theme'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light'
}

const theme = ref(getInitialTheme())

function applyTheme(val) {
  const root = document.documentElement
  const mode = val === 'dark' ? 'dark' : 'light'
  root.dataset.mode = mode
  root.classList.toggle('dark', mode === 'dark')
  root.classList.toggle('light', mode === 'light')
  try {
    localStorage.setItem(THEME_KEY, mode)
  } catch {
    // Ignore storage access errors
  }
}

applyTheme(theme.value)

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(theme.value)
  }

  function setTheme(val) {
    if (val === 'light' || val === 'dark') {
      theme.value = val
      applyTheme(val)
    }
  }

  return {
    theme,
    toggleTheme,
    setTheme
  }
}
