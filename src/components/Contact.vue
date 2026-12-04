<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { profile } from '../data/portfolio.js'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const copyState = ref('idle') // 'idle' | 'copied' | 'failed'
let copyTimer = null

const emailAddress = computed(() => (profile.socials?.email || '').replace(/^mailto:/, ''))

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

const contactRows = computed(() => [
  {
    id: 'send-email',
    label: t.value.contact.sendEmail,
    value: emailAddress.value,
    actionLabel: 'mailto',
    href: profile.socials.email,
    external: false
  },
  {
    id: 'copy-email',
    label: copyState.value === 'copied' ? t.value.hero.emailCopied : t.value.contact.copyAddress,
    value: emailAddress.value,
    actionLabel:
      copyState.value === 'copied'
        ? 'Copied'
        : copyState.value === 'failed'
          ? 'Unavailable'
          : 'Copy',
    onClick: copyEmail
  },
  {
    id: 'github',
    label: t.value.contact.github,
    value: 'github.com/haminh7036',
    actionLabel: 'Open',
    href: profile.socials.github,
    external: true
  },
  {
    id: 'linkedin',
    label: t.value.contact.linkedin,
    value: 'linkedin.com/in/haminh7036',
    actionLabel: 'Open',
    href: profile.socials.linkedin,
    external: true
  }
])

function triggerRow(idx) {
  const row = contactRows.value[idx]
  if (row?.onClick) row.onClick()
}

const liveStatus = computed(() => {
  if (copyState.value === 'copied') return `Copied ${emailAddress.value} to clipboard.`
  if (copyState.value === 'failed')
    return `Clipboard blocked. Copy manually: ${emailAddress.value}.`
  return ''
})

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <section id="contact" aria-label="Contact" class="section-band bg-[var(--color-paper)]">
    <div class="page-wrap grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div class="lg:col-span-5 space-y-5 min-w-0">
        <div class="flex items-baseline gap-4 min-w-0">
          <span
            class="text-xs font-medium num text-[var(--color-muted)] shrink-0"
            aria-hidden="true"
          >
            05
          </span>
          <h2 class="text-[var(--color-ink)]">{{ t.contact.heading }}</h2>
        </div>

        <p class="text-base leading-[1.62] text-[var(--color-ink-2)] max-w-[44ch]">
          {{ t.contact.intro }}
        </p>

        <div
          class="pt-4 border-t border-[var(--color-rule)] text-sm text-[var(--color-muted)] space-y-1"
        >
          <div class="text-[var(--color-ink)] font-medium">{{ t.hero.location }}</div>
          <div>{{ t.hero.status }}</div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div
          class="hidden sm:grid grid-cols-12 gap-4 pb-3 border-b border-[var(--color-ink)] text-xs font-medium text-[var(--color-muted)]"
        >
          <span class="col-span-1">#</span>
          <span class="col-span-4">Channel</span>
          <span class="col-span-5">Address</span>
          <span class="col-span-2 text-right">Action</span>
        </div>

        <div
          class="border-t sm:border-t-0 border-[var(--color-ink)] divide-y divide-[var(--color-rule)] border-b border-b-[var(--color-rule)]"
        >
          <template v-for="(row, idx) in contactRows" :key="row.id">
            <a
              v-if="row.href"
              :href="row.href"
              :target="row.external ? '_blank' : undefined"
              :rel="row.external ? 'noopener noreferrer' : undefined"
              :data-testid="`contact-row-${idx}`"
              class="grid grid-cols-12 gap-3 sm:gap-4 items-center min-h-[52px] py-3 px-2 -mx-2 text-left no-underline hover:bg-[var(--color-paper-2)] transition-colors"
            >
              <span
                class="col-span-2 sm:col-span-1 text-xs font-medium num text-[var(--color-muted)]"
              >
                0{{ idx + 1 }}
              </span>
              <span
                class="col-span-6 sm:col-span-4 text-sm sm:text-base font-medium text-[var(--color-ink)]"
              >
                {{ row.label }}
              </span>
              <span
                class="hidden sm:inline sm:col-span-5 text-sm text-[var(--color-muted)] truncate"
              >
                {{ row.value }}
              </span>
              <span
                class="col-span-4 sm:col-span-2 text-sm font-medium text-[var(--color-ink)] inline-flex items-center justify-end gap-1 whitespace-nowrap"
              >
                <span class="studio-link">{{ row.actionLabel }}</span>
                <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <button
              v-else
              type="button"
              :data-testid="`contact-row-${idx}`"
              class="w-[calc(100%+1rem)] grid grid-cols-12 gap-3 sm:gap-4 items-center min-h-[52px] py-3 px-2 -mx-2 text-left bg-transparent border-0 cursor-pointer hover:bg-[var(--color-paper-2)] transition-colors"
              @click="triggerRow(idx)"
            >
              <span
                class="col-span-2 sm:col-span-1 text-xs font-medium num text-[var(--color-muted)]"
              >
                0{{ idx + 1 }}
              </span>
              <span
                class="col-span-6 sm:col-span-4 text-sm sm:text-base font-medium text-[var(--color-ink)]"
              >
                {{ row.label }}
              </span>
              <span
                class="hidden sm:inline sm:col-span-5 text-sm text-[var(--color-muted)] truncate"
              >
                {{ row.value }}
              </span>
              <span
                class="col-span-4 sm:col-span-2 text-sm font-medium text-[var(--color-ink)] text-right whitespace-nowrap studio-link"
              >
                {{ row.actionLabel }}
              </span>
            </button>
          </template>
        </div>

        <p
          role="status"
          aria-live="polite"
          class="mt-3 text-xs font-medium text-[var(--color-muted)] min-h-[1.25rem]"
        >
          {{ liveStatus }}
        </p>
      </div>
    </div>
  </section>
</template>
