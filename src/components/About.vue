<script setup>
import { computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { profile } from '../data/portfolio.js'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const verifiedFigures = computed(() => [
  { value: '5+', label: 'Years production backend' },
  { value: '60+', label: 'Production batch jobs' },
  { value: '1M+', label: 'SKUs processed in MySQL' },
  { value: '2', label: 'Merged Laravel Telescope PRs' }
])
</script>

<template>
  <section
    id="about"
    aria-label="About"
    class="section-band bg-[var(--color-paper)] border-b border-[var(--color-rule)]"
  >
    <div class="page-wrap">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <!-- Natural-colour portrait plate with crop marks and 1:1 ratio redline -->
        <figure class="lg:col-span-4 m-0 max-w-[280px]">
          <div class="flex items-stretch gap-3">
            <div class="crop sheet p-2 flex-1 min-w-0">
              <img
                :src="profile.avatar"
                :alt="profile.name"
                width="256"
                height="256"
                class="w-full aspect-square object-cover rounded-[2px]"
                loading="eager"
              />
            </div>
            <div
              aria-hidden="true"
              class="flex flex-col items-center justify-between py-1 shrink-0"
            >
              <span class="w-2 h-[1px] bg-[var(--color-guide)]"></span>
              <span class="flex-1 w-[1px] bg-[var(--color-guide)] my-1"></span>
              <span class="text-xs font-medium text-[var(--color-muted)] num py-1">1:1</span>
              <span class="flex-1 w-[1px] bg-[var(--color-guide)] my-1"></span>
              <span class="w-2 h-[1px] bg-[var(--color-guide)]"></span>
            </div>
          </div>
          <figcaption class="mt-4 text-xs font-medium text-[var(--color-muted)] space-y-0.5">
            <div class="text-[var(--color-ink)]">{{ profile.name }}, {{ profile.handle }}</div>
            <div>{{ t.hero.location }}</div>
          </figcaption>
        </figure>

        <!-- Biography & open-source record -->
        <div class="lg:col-span-8 space-y-6 min-w-0">
          <div class="flex items-baseline gap-4 min-w-0">
            <span
              class="text-xs font-medium num text-[var(--color-muted)] shrink-0"
              aria-hidden="true"
            >
              01
            </span>
            <h2 class="text-[var(--color-ink)]">{{ t.about.heading }}</h2>
          </div>

          <div class="space-y-4 text-base leading-[1.65] text-[var(--color-ink-2)] max-w-[62ch]">
            <p>{{ t.about.p1 }}</p>
            <p>{{ t.about.p2 }}</p>
          </div>

          <div class="pt-6 border-t border-[var(--color-rule)] space-y-3 max-w-[62ch]">
            <div class="text-sm font-medium text-[var(--color-ink)]">
              {{ t.about.coreValuesTitle }}
            </div>
            <p class="text-sm leading-[1.6] text-[var(--color-ink-2)]">
              {{ t.about.coreValues }}
            </p>
            <div class="flex flex-wrap items-center gap-6 pt-1 text-sm font-medium">
              <a
                href="https://github.com/laravel/telescope/pull/1669"
                target="_blank"
                rel="noopener noreferrer"
                class="studio-link inline-flex items-center gap-1 min-h-[44px] text-[var(--color-ink)] num"
              >
                <span>Telescope PR #1669</span>
                <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/laravel/telescope/pull/1671"
                target="_blank"
                rel="noopener noreferrer"
                class="studio-link inline-flex items-center gap-1 min-h-[44px] text-[var(--color-ink)] num"
              >
                <span>Telescope PR #1671</span>
                <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl
            class="pt-6 border-t border-[var(--color-rule)] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-[62ch] m-0 text-sm"
          >
            <div class="space-y-0.5">
              <dt class="text-xs font-medium text-[var(--color-muted)]">
                {{ t.about.educationLabel }}
              </dt>
              <dd class="m-0 text-[var(--color-ink-2)] num">{{ t.about.education }}</dd>
            </div>
            <div class="space-y-0.5">
              <dt class="text-xs font-medium text-[var(--color-muted)]">
                {{ t.about.languagesLabel }}
              </dt>
              <dd class="m-0 text-[var(--color-ink-2)]">{{ t.about.languages }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Verified CV measurement strip -->
      <dl
        class="mt-16 lg:mt-20 border-t border-[var(--color-ink)] grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[var(--color-rule)] m-0"
      >
        <div
          v-for="item in verifiedFigures"
          :key="item.label"
          class="py-7 px-4 odd:pl-0 lg:odd:pl-6 lg:first:pl-0 border-b border-[var(--color-rule)] space-y-2"
        >
          <dd
            class="m-0 font-display text-4xl sm:text-5xl text-[var(--color-ink)] num leading-none"
          >
            {{ item.value }}
          </dd>
          <dt class="text-xs font-medium text-[var(--color-muted)]">
            {{ item.label }}
          </dt>
        </div>
      </dl>
    </div>
  </section>
</template>
