<script setup>
import { ref, computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const selectedIndex = ref(0)
const heading = computed(() => t.value.experience.heading)
const totalRoles = computed(() =>
  t.value.experience.items.reduce((sum, item) => sum + item.roles.length, 0)
)

function selectExperience(idx) {
  selectedIndex.value = idx
}
</script>

<template>
  <section
    id="experience"
    aria-label="Experience"
    class="section-band bg-[var(--color-paper-2)] border-b border-[var(--color-rule)]"
  >
    <div class="page-wrap space-y-12">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="flex items-baseline gap-4 min-w-0">
          <span
            class="text-xs font-medium num text-[var(--color-muted)] shrink-0"
            aria-hidden="true"
          >
            02
          </span>
          <h2 class="text-[var(--color-ink)]">{{ heading }}</h2>
        </div>
        <p class="text-sm font-medium text-[var(--color-muted)] num">
          {{ t.experience.items.length }} companies, {{ totalRoles }} roles, 2020 to 2026
        </p>
      </div>

      <div class="border-t border-[var(--color-ink)] divide-y divide-[var(--color-rule)]">
        <article
          v-for="(exp, idx) in t.experience.items"
          :key="exp.company"
          :data-testid="`exp-row-${idx}`"
          class="relative py-8 sm:py-9 px-4 sm:px-6 transition-colors"
          :class="selectedIndex === idx ? 'bg-[var(--color-paper-hi)]' : ''"
          @click="selectExperience(idx)"
        >
          <div
            v-if="selectedIndex === idx"
            aria-hidden="true"
            class="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--color-accent)]"
          ></div>

          <div
            class="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] gap-y-2 md:gap-x-10 items-baseline"
          >
            <div class="flex items-baseline gap-4 min-w-0">
              <span class="text-xs font-medium num text-[var(--color-muted)] shrink-0 w-6">
                0{{ idx + 1 }}
              </span>
              <h3 class="text-[var(--color-ink)] min-w-0">
                {{ exp.company }}
              </h3>
            </div>

            <div
              class="pl-10 md:pl-0 md:text-right text-sm font-medium text-[var(--color-muted)] num shrink-0 whitespace-nowrap"
            >
              {{ exp.period }}
            </div>
          </div>

          <div class="mt-5 pl-10 divide-y divide-[var(--color-rule)]">
            <div
              v-for="entry in exp.roles"
              :key="entry.hash"
              class="py-4 first:pt-0 last:pb-0 space-y-2"
            >
              <div class="text-base font-medium text-[var(--color-ink)]">
                {{ entry.role }}
              </div>
              <p class="text-sm sm:text-base leading-[1.62] text-[var(--color-ink-2)] max-w-[54ch]">
                {{ entry.description }}
              </p>
              <div v-if="entry.link" class="pt-1">
                <a
                  :href="entry.link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="studio-link inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[var(--color-ink)] whitespace-nowrap"
                  @click.stop
                >
                  <span>{{ entry.link.label }}</span>
                  <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
