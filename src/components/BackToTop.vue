<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { ArrowUp } from '@lucide/vue'
import { useNavigation } from '../composables/useNavigation.js'

const SCROLL_THRESHOLD = 400
const pastThreshold = ref(false)
const footerVisible = ref(false)
const visible = computed(() => pastThreshold.value && !footerVisible.value)
const { scrollToTop } = useNavigation()
let footerObserver = null

function updateVisibility() {
  pastThreshold.value = window.scrollY > SCROLL_THRESHOLD
}

onMounted(() => {
  updateVisibility()
  window.addEventListener('scroll', updateVisibility, { passive: true })

  const footer = document.querySelector('footer')
  if (footer && typeof window.IntersectionObserver === 'function') {
    footerObserver = new window.IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1]
        if (latest) {
          footerVisible.value = latest.isIntersecting
        }
      },
      { threshold: 0 }
    )
    footerObserver.observe(footer)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateVisibility)
  if (footerObserver) {
    footerObserver.disconnect()
    footerObserver = null
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition-[opacity,transform] duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    leave-active-class="transition-[opacity,transform] duration-150 ease-in"
    leave-to-class="opacity-0 translate-y-2"
  >
    <button
      v-if="visible"
      type="button"
      data-testid="back-to-top"
      aria-label="Back to top"
      title="Back to top"
      class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[var(--z-sticky)] w-11 h-11 inline-flex items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper-hi)] text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-paper-2)] cursor-pointer transition-colors no-print"
      @click="scrollToTop"
    >
      <ArrowUp class="w-4 h-4" aria-hidden="true" />
    </button>
  </Transition>
</template>
