<script setup>
import { profile } from '../data/portfolio.js'
import { useI18n } from '../composables/useI18n.js'
import { useNavigation } from '../composables/useNavigation.js'

const { t } = useI18n()
const { goToSection } = useNavigation()

function scrollTop(e) {
  e.preventDefault()
  goToSection(0)
}
</script>

<template>
  <footer class="proof-surface border-t-2 border-[var(--color-ink)] py-14 sm:py-16">
    <div class="page-wrap space-y-10">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div
          class="font-display text-4xl sm:text-6xl tracking-[-0.022em] text-[var(--color-ink)] leading-none"
        >
          {{ profile.name }}
        </div>

        <a
          href="#overview"
          class="studio-link text-sm font-medium text-[var(--color-ink)] min-h-[44px] inline-flex items-center self-start sm:self-end no-print"
          @click="scrollTop"
        >
          Back to top
        </a>
      </div>

      <div
        class="pt-6 border-t border-[var(--color-rule)] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-medium text-[var(--color-muted)]"
      >
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>{{ t.footer.builtWith }}</span>
          <span class="hidden md:inline text-[var(--color-rule)]" aria-hidden="true">/</span>
          <span class="hidden md:inline num">Keys: 1 to 5 jump sections, gg top, G bottom</span>
        </div>
        <div class="num">{{ profile.name }}, 2026</div>
      </div>
    </div>
  </footer>
</template>
