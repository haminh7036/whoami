import { ref } from 'vue'

export const chapters = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'experience', index: '02', label: 'Experience' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'stack', index: '04', label: 'Stack' },
  { id: 'contact', index: '05', label: 'Contact' }
]

const activeChapter = ref(0)
let observer = null
let lastGKeyTime = 0

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
}

function goToSection(index, updateHash = true) {
  const clamped = Math.max(0, Math.min(chapters.length - 1, index))
  const target = chapters[clamped]
  if (!target) return

  activeChapter.value = clamped
  const el = document.getElementById(target.id)
  if (el) {
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    })
  }
  if (updateHash && window.location.hash !== `#${target.id}`) {
    window.history.replaceState(null, '', `#${target.id}`)
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  activeChapter.value = 0
  if (window.location.hash !== '#overview') {
    window.history.replaceState(null, '', '#overview')
  }
}

function syncFromHash() {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash) return
  const idx = chapters.findIndex((c) => c.id === hash)
  if (idx !== -1) {
    activeChapter.value = idx
    const el = document.getElementById(hash)
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
  }
}

function handleKeyDown(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  const tag = e.target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
    return
  }

  const key = e.key

  if (key === 'g') {
    const now = Date.now()
    if (now - lastGKeyTime < 400) {
      e.preventDefault()
      lastGKeyTime = 0
      scrollToTop()
    } else {
      lastGKeyTime = now
    }
    return
  }
  lastGKeyTime = 0

  if (key === 'G') {
    e.preventDefault()
    goToSection(chapters.length - 1)
    return
  }

  if (key >= '1' && key <= String(chapters.length)) {
    e.preventDefault()
    goToSection(Number(key) - 1)
  }
}

function mountNavigation() {
  syncFromHash()
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('hashchange', syncFromHash)

  if (typeof window.IntersectionObserver === 'function') {
    observer = new window.IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (!visible.length) return
        const idx = chapters.findIndex((c) => c.id === visible[0].target.id)
        if (idx !== -1) {
          activeChapter.value = idx
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6]
      }
    )

    for (const chap of chapters) {
      const el = document.getElementById(chap.id)
      if (el) observer.observe(el)
    }
  }
}

function unmountNavigation() {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('hashchange', syncFromHash)
  if (observer) {
    observer.disconnect()
    observer = null
  }
}

export function useNavigation() {
  return {
    chapters,
    activeChapter,
    goToSection,
    scrollToTop,
    mountNavigation,
    unmountNavigation
  }
}
