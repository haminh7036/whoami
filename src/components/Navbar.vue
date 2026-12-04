<script setup>
import { useTheme } from '../composables/useTheme.js'
import { useNavigation } from '../composables/useNavigation.js'
import { profile } from '../data/portfolio.js'

const { theme, toggleTheme } = useTheme()
const { chapters, activeChapter, goToSection } = useNavigation()

function onNavClick(idx, e) {
  e.preventDefault()
  goToSection(idx)
}
</script>

<template>
  <header
    class="proof-surface sticky top-0 z-[var(--z-sticky-nav)] border-b border-[var(--color-rule)] no-print"
  >
    <div class="page-wrap h-16 flex items-center justify-between gap-4">
      <a
        href="#overview"
        class="min-h-[44px] inline-flex items-baseline gap-3 text-[var(--color-ink)] no-underline shrink-0 whitespace-nowrap"
        @click="onNavClick(0, $event)"
      >
        <span class="font-display text-lg tracking-[-0.015em]">{{ profile.name }}</span>
        <span class="hidden lg:inline text-xs font-medium text-[var(--color-muted)]">
          {{ profile.title }}
        </span>
      </a>

      <div class="flex items-center gap-3 sm:gap-6 min-w-0">
        <nav aria-label="Primary" class="hidden sm:flex items-center gap-5 lg:gap-7">
          <a
            v-for="(chap, idx) in chapters"
            :key="chap.id"
            :href="`#${chap.id}`"
            :data-testid="`nav-chapter-${chap.index}`"
            :aria-current="activeChapter === idx ? 'location' : undefined"
            class="min-h-[44px] inline-flex items-center text-sm font-medium whitespace-nowrap no-underline border-b-2 transition-colors"
            :class="
              activeChapter === idx
                ? 'text-[var(--color-ink)] border-[var(--color-accent)]'
                : 'text-[var(--color-muted)] border-transparent hover:text-[var(--color-ink)] hover:border-[var(--color-accent)]'
            "
            @click="onNavClick(idx, $event)"
          >
            {{ chap.label }}
          </a>
        </nav>

        <nav aria-label="Compact sections" class="flex sm:hidden items-center gap-2">
          <a
            v-for="(chap, idx) in chapters"
            :key="`m-${chap.id}`"
            :href="`#${chap.id}`"
            :aria-label="chap.label"
            :aria-current="activeChapter === idx ? 'location' : undefined"
            class="min-h-[44px] px-1 inline-flex items-center text-xs font-medium num whitespace-nowrap no-underline border-b-2 transition-colors"
            :class="
              activeChapter === idx
                ? 'text-[var(--color-ink)] border-[var(--color-accent)]'
                : 'text-[var(--color-muted)] border-transparent'
            "
            @click="onNavClick(idx, $event)"
          >
            {{ chap.index }}
          </a>
        </nav>

        <span
          class="hidden sm:inline-block h-4 w-[1px] bg-[var(--color-rule)]"
          aria-hidden="true"
        ></span>

        <button
          type="button"
          data-testid="theme-toggle"
          class="min-h-[44px] px-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink)] border border-[var(--color-rule)] rounded-[2px] bg-[var(--color-paper-hi)] hover:border-[var(--color-ink)] cursor-pointer transition-colors shrink-0 whitespace-nowrap"
          :aria-label="'Toggle theme, current: ' + theme"
          :aria-pressed="theme === 'dark'"
          @click="toggleTheme"
        >
          <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
        </button>

        <a
          href="#contact"
          class="hidden md:inline-flex items-center min-h-[44px] px-4 text-sm font-medium text-[var(--color-ink)] border border-[var(--color-ink)] rounded-[2px] bg-[var(--color-paper-hi)] hover:bg-[var(--color-paper-2)] no-underline transition-colors whitespace-nowrap shrink-0"
          @click="onNavClick(4, $event)"
        >
          Email
        </a>
      </div>
    </div>
  </header>
</template>
