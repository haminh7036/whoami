<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { profile } from '../data/portfolio.js'
import { useI18n } from '../composables/useI18n.js'
import { useNavigation } from '../composables/useNavigation.js'

const { t } = useI18n()
const { goToSection } = useNavigation()

const wordmarkRef = ref(null)
const frameRef = ref(null)
const copyState = ref('idle') // 'idle' | 'copied' | 'failed'
const emailAddress = computed(() => (profile.socials?.email || '').replace(/^mailto:/, ''))

const metrics = ref({
  measured: false,
  fontSizePx: 0,
  widthPx: 0,
  heightPx: 0,
  capPx: 0,
  xHeightPx: 0,
  descenderPx: 0,
  capTopPct: 18,
  xTopPct: 44,
  baseTopPct: 80,
  descTopPct: 95
})

let resizeObserver = null
let copyTimer = null

function measureWordmark() {
  const el = wordmarkRef.value
  const frame = frameRef.value
  if (!el || !frame) return

  const cs = window.getComputedStyle(el)
  const fontSize = parseFloat(cs.fontSize) || 0
  const rect = el.getBoundingClientRect()
  if (!fontSize || !rect.height) return

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  let capPx = Math.round(fontSize * 0.7)
  let xHeightPx = Math.round(fontSize * 0.49)
  let ascentPx = fontSize * 0.78
  let descentPx = fontSize * 0.22

  if (ctx) {
    ctx.font = `${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`
    const full = ctx.measureText(profile.name)
    const cap = ctx.measureText('H')
    const ex = ctx.measureText('x')
    const desc = ctx.measureText('pg')

    if (cap.actualBoundingBoxAscent > 0) {
      capPx = Math.round(cap.actualBoundingBoxAscent)
    }
    if (ex.actualBoundingBoxAscent > 0) {
      xHeightPx = Math.round(ex.actualBoundingBoxAscent)
    }
    if (full.fontBoundingBoxAscent > 0) {
      ascentPx = full.fontBoundingBoxAscent
      descentPx = full.fontBoundingBoxDescent || descentPx
    } else if (cap.actualBoundingBoxAscent > 0) {
      ascentPx = cap.actualBoundingBoxAscent * 1.12
      descentPx = desc.actualBoundingBoxDescent || descentPx
    }
  }

  const totalEm = ascentPx + descentPx
  const halfLeading = (rect.height - totalEm) / 2
  const baselinePx = halfLeading + ascentPx
  const descVisualPx = Math.min(descentPx, fontSize * 0.24)
  const clampPct = (v) => Math.max(1, Math.min(99, Number(v.toFixed(1))))

  metrics.value = {
    measured: true,
    fontSizePx: Math.round(fontSize),
    widthPx: Math.round(rect.width),
    heightPx: Math.round(rect.height),
    capPx,
    xHeightPx,
    descenderPx: Math.round(descentPx),
    capTopPct: clampPct(((baselinePx - capPx) / rect.height) * 100),
    xTopPct: clampPct(((baselinePx - xHeightPx) / rect.height) * 100),
    baseTopPct: clampPct((baselinePx / rect.height) * 100),
    descTopPct: clampPct(((baselinePx + descVisualPx) / rect.height) * 100)
  }
}

async function copyEmail() {
  if (copyTimer) clearTimeout(copyTimer)
  try {
    if (!emailAddress.value || !navigator.clipboard?.writeText) {
      copyState.value = 'failed'
      return
    }
    await navigator.clipboard.writeText(emailAddress.value)
    copyState.value = 'copied'
    copyTimer = setTimeout(() => {
      copyState.value = 'idle'
    }, 2200)
  } catch {
    copyState.value = 'failed'
    copyTimer = setTimeout(() => {
      copyState.value = 'idle'
    }, 3500)
  }
}

const copyLabel = computed(() => {
  if (copyState.value === 'copied') return t.value.hero.emailCopied
  if (copyState.value === 'failed') return emailAddress.value
  return t.value.hero.copyEmail
})

const copyAnnouncement = computed(() => {
  if (copyState.value === 'copied')
    return `Email address ${emailAddress.value} copied to clipboard.`
  if (copyState.value === 'failed')
    return `Clipboard unavailable. Email address is ${emailAddress.value}.`
  return ''
})

function onProjectsClick(e) {
  e.preventDefault()
  goToSection(2)
}

onMounted(() => {
  measureWordmark()
  if (document.fonts?.ready) {
    document.fonts.ready.then(measureWordmark).catch(() => {})
  }
  if (typeof window.ResizeObserver === 'function' && wordmarkRef.value) {
    resizeObserver = new window.ResizeObserver(measureWordmark)
    resizeObserver.observe(wordmarkRef.value)
  }
})

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <section
    id="overview"
    aria-label="Overview"
    class="proof-surface proof-surface--fade border-b-2 border-[var(--color-ink)]"
  >
    <div
      class="page-wrap min-h-[min(calc(100svh-4rem),38rem)] sm:min-h-[min(calc(100svh-4rem),52.25rem)] flex flex-col justify-between py-6 sm:py-10 lg:py-12 gap-6 sm:gap-8"
    >
      <!-- Proof strip annotation (decorative measurement meta) -->
      <div
        aria-hidden="true"
        class="pb-3 border-b border-[var(--color-rule)] flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs font-medium text-[var(--color-muted)] num"
      >
        <span>Portfolio proof</span>
        <span class="hidden md:inline">
          Hedvig Letters Serif<template v-if="metrics.measured"
            >, {{ metrics.fontSizePx }} px</template
          >
        </span>
        <span>{{ t.hero.status }}</span>
      </div>

      <!-- Measured wordmark proof sheet -->
      <div class="relative flex items-center gap-5 my-auto py-4 sm:py-6">
        <span class="hidden lg:block reg-target shrink-0" aria-hidden="true"></span>

        <div
          ref="frameRef"
          class="crop flex-1 min-w-0 border border-[var(--color-guide)] px-5 sm:px-10 lg:px-14 py-8 sm:py-12 lg:py-14 relative"
        >
          <!-- Corner clear-space squares proportional to x-height -->
          <span
            aria-hidden="true"
            class="hidden md:block guide-clear-box absolute top-0 left-0 w-10 h-10 pointer-events-none"
          ></span>
          <span
            aria-hidden="true"
            class="hidden md:block guide-clear-box absolute top-0 right-0 w-10 h-10 pointer-events-none"
          ></span>
          <span
            aria-hidden="true"
            class="hidden md:block guide-clear-box absolute bottom-0 left-0 w-10 h-10 pointer-events-none"
          ></span>
          <span
            aria-hidden="true"
            class="hidden md:block guide-clear-box absolute bottom-0 right-0 w-10 h-10 pointer-events-none"
          ></span>

          <div class="relative inline-block w-full text-center">
            <!-- Real measured horizontal construction guides -->
            <div aria-hidden="true" class="absolute inset-0 pointer-events-none">
              <div
                class="guide-rule w-full absolute left-0"
                :style="{ top: `${metrics.capTopPct}%` }"
              ></div>
              <div
                class="guide-rule w-full absolute left-0 opacity-65"
                :style="{ top: `${metrics.xTopPct}%` }"
              ></div>
              <div
                class="guide-rule w-full absolute left-0"
                :style="{ top: `${metrics.baseTopPct}%` }"
              ></div>
              <div
                class="guide-rule w-full absolute left-0 opacity-50"
                :style="{ top: `${metrics.descTopPct}%` }"
              ></div>
            </div>

            <h1
              ref="wordmarkRef"
              class="relative inline-block text-[clamp(3.6rem,12vw,10rem)] leading-[1.24] tracking-[-0.022em] text-[var(--color-ink)] select-text"
            >
              {{ profile.name }}
            </h1>
          </div>
        </div>

        <!-- Live font metric readouts (real pixel measurements) -->
        <div
          v-if="metrics.measured"
          aria-hidden="true"
          class="hidden xl:flex flex-col justify-between self-stretch py-6 text-xs font-medium text-[var(--color-muted)] num whitespace-nowrap shrink-0"
        >
          <span>Cap {{ metrics.capPx }} px</span>
          <span>x-height {{ metrics.xHeightPx }} px</span>
          <span>Width {{ metrics.widthPx }} px</span>
          <span>Desc {{ metrics.descenderPx }} px</span>
        </div>

        <span class="hidden lg:block reg-target shrink-0" aria-hidden="true"></span>
      </div>

      <!-- Bottom ledge: one sentence + two printed actions -->
      <div
        class="pt-6 border-t border-[var(--color-rule)] grid grid-cols-1 md:grid-cols-12 items-end gap-6"
      >
        <p
          class="md:col-span-6 text-[var(--text-lead)] leading-[1.45] text-[var(--color-ink-2)] max-w-[40ch]"
        >
          Backend engineer building PHP, Laravel, MySQL, and Go systems.
        </p>

        <div class="md:col-span-6 flex flex-wrap items-center md:justify-end gap-5">
          <a
            href="#projects"
            data-testid="hero-view-projects"
            class="btn btn--primary crop crop--sm"
            @click="onProjectsClick"
          >
            {{ t.hero.viewProjects }}
          </a>

          <button
            type="button"
            data-testid="hero-copy-email"
            class="btn crop crop--sm"
            @click="copyEmail"
          >
            {{ copyLabel }}
          </button>

          <span class="sr-only" role="status" aria-live="polite">{{ copyAnnouncement }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
