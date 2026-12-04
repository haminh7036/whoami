<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const selectedIndex = ref(0)

function selectCategory(idx) {
  selectedIndex.value = idx
}

function formatIndex(num) {
  return String(num).padStart(2, '0')
}

const sysRows = computed(() => [
  { label: 'Operating system', value: t.value.sysinfo.os },
  { label: 'Window manager', value: t.value.sysinfo.wm },
  { label: 'Shell', value: t.value.sysinfo.shell },
  { label: 'Terminal and editor', value: `${t.value.sysinfo.term} / ${t.value.sysinfo.editor}` },
  { label: 'Primary stack', value: t.value.sysinfo.focus }
])
</script>

<template>
  <section
    id="stack"
    aria-label="Stack"
    class="section-band bg-[var(--color-paper-2)] border-b border-[var(--color-rule)]"
  >
    <div class="page-wrap space-y-12">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="flex items-baseline gap-4 min-w-0">
          <span
            class="text-xs font-medium num text-[var(--color-muted)] shrink-0"
            aria-hidden="true"
          >
            04
          </span>
          <h2 class="text-[var(--color-ink)]">{{ t.skills.heading }}</h2>
        </div>
        <p class="text-sm font-medium text-[var(--color-muted)]">
          Production backend, infrastructure, and Linux workstation
        </p>
      </div>

      <!-- Three crop-marked Studio specimen cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        <div
          v-for="(cat, idx) in t.skills.categories"
          :key="cat.name"
          :data-testid="`skill-col-${idx}`"
          class="crop sheet p-6 sm:p-7 flex flex-col justify-between transition-colors"
          @click="selectCategory(idx)"
        >
          <div>
            <div
              class="pb-4 border-b border-[var(--color-ink)] flex items-baseline justify-between gap-3"
            >
              <div class="flex items-baseline gap-3 min-w-0">
                <span class="text-xs font-medium num text-[var(--color-muted)] shrink-0">
                  {{ formatIndex(idx + 1) }}
                </span>
                <h3 class="text-xl text-[var(--color-ink)] min-w-0">
                  {{ cat.name }}
                </h3>
              </div>
              <span class="text-xs font-medium num text-[var(--color-muted)] shrink-0">
                {{ formatIndex(cat.items.length) }}
              </span>
            </div>

            <ul class="divide-y divide-[var(--color-rule)] list-none p-0 m-0">
              <li
                v-for="(item, itemIdx) in cat.items"
                :key="item"
                class="py-3.5 flex items-baseline justify-between gap-4 text-sm"
              >
                <span class="text-[var(--color-ink-2)] font-normal">{{ item }}</span>
                <span class="text-xs font-medium text-[var(--color-muted)] num shrink-0">
                  {{ formatIndex(idx + 1) }}.{{ formatIndex(itemIdx + 1) }}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Single inverted ink band carrying daily Linux workstation facts -->
  <section
    id="workstation"
    aria-label="Daily environment"
    class="workstation-band py-20 lg:py-24 border-b border-[var(--band-dark-rule)]"
  >
    <div class="page-wrap space-y-10">
      <div class="guide-rule w-full" aria-hidden="true"></div>
      <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
        <h2 class="text-2xl sm:text-3xl text-[var(--band-dark-ink)]">Daily Linux environment</h2>
        <p class="text-sm text-[var(--band-dark-muted)]">Development workstation specification</p>
      </div>

      <dl
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-[var(--band-dark-rule)] divide-y sm:divide-y-0 sm:gap-x-8 sm:gap-y-6 m-0 pt-6"
      >
        <div
          v-for="row in sysRows"
          :key="row.label"
          class="py-3 sm:py-0 sm:border-l sm:first:border-l-0 sm:border-[var(--band-dark-rule)] sm:pl-6 sm:first:pl-0 space-y-1.5"
        >
          <dt class="text-xs font-medium text-[var(--band-dark-muted)]">{{ row.label }}</dt>
          <dd class="m-0 text-sm font-medium text-[var(--band-dark-ink)]">{{ row.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
