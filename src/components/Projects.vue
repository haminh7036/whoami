<script setup>
import { ref, computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const activeCategory = ref('All')
const selectedIndex = ref(0)
const heading = computed(() => t.value.projects.heading)

const categories = computed(() => {
  const cats = new Set(t.value.projects.items.map((p) => p.category))
  return ['All', ...Array.from(cats)]
})

function getCategoryCount(cat) {
  if (cat === 'All') return t.value.projects.items.length
  return t.value.projects.items.filter((p) => p.category === cat).length
}

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') return t.value.projects.items
  return t.value.projects.items.filter((p) => p.category === activeCategory.value)
})

function selectCategory(cat) {
  activeCategory.value = cat
  selectedIndex.value = 0
}

const safeIndex = computed(() =>
  Math.min(selectedIndex.value, Math.max(0, filteredProjects.value.length - 1))
)

const selectedProject = computed(() => filteredProjects.value[safeIndex.value] || null)

function selectProject(idx) {
  selectedIndex.value = idx
}

function formatIndex(num) {
  return String(num).padStart(2, '0')
}

// Verified specification facts drawn strictly from translations.js
const specsByProjectId = {
  'ecommerce-batch-platform': [
    { label: 'Runtime migration', value: 'PHP 5.6 to 8.4 (5 months)' },
    { label: 'Framework', value: 'Laravel 5.2 to 12' },
    { label: 'Workload', value: '60+ batches, 1M+ SKUs' },
    { label: 'Maintenance check', value: 'Gemini (laravel/ai)' },
    { label: 'Image sync', value: '1 to 2h down to 5 to 15m' }
  ],
  'contract-management-system': [
    { label: 'Architecture', value: 'RESTful APIs & React.js UI' },
    { label: 'Integration', value: 'Electronic approval engine' },
    { label: 'Performance', value: 'Deep pagination & N+1 fixes' },
    { label: 'Visibility', value: 'Private / Company' }
  ],
  'laravel-telescope': [
    { label: 'Contributions', value: '2 merged pull requests' },
    { label: 'PR #1669', value: 'Filter DevTools probes' },
    { label: 'PR #1671', value: 'Fix dump collapse toggle' },
    { label: 'Visibility', value: 'Open Source' }
  ],
  'expense-go': [
    { label: 'API stack', value: 'Go (REST API)' },
    { label: 'Database', value: 'Managed PostgreSQL' },
    { label: 'API hosting', value: 'GCP, Nginx, Cloudflare TLS' },
    { label: 'Endpoint', value: '/health public check' }
  ],
  whoami: [
    { label: 'Stack', value: 'Vue 3, Vite, Tailwind CSS' },
    { label: 'Theme', value: 'Hallmark Studio proof sheet' },
    { label: 'Visibility', value: 'Open Source' }
  ],
  'neovim-config': [
    { label: 'Language', value: 'Modular Lua' },
    { label: 'Tooling', value: 'LSP and Treesitter' },
    { label: 'Targets', value: 'PHP/Laravel, Go, web' },
    { label: 'Visibility', value: 'Open Source' }
  ]
}

const activeSpecs = computed(() => {
  const proj = selectedProject.value
  if (!proj) return []
  return (
    specsByProjectId[proj.id] || [
      { label: 'Category', value: proj.category },
      {
        label: 'Visibility',
        value: proj.private ? t.value.projects.privateBadge : t.value.projects.publicBadge
      }
    ]
  )
})
</script>

<template>
  <section
    id="projects"
    aria-label="Selected Work"
    class="section-band bg-[var(--color-paper)] border-b border-[var(--color-rule)]"
  >
    <div class="page-wrap space-y-12">
      <!-- Header & horizontal filter strip -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="flex items-baseline gap-4 min-w-0">
          <span
            class="text-xs font-medium num text-[var(--color-muted)] shrink-0"
            aria-hidden="true"
          >
            03
          </span>
          <h2 class="text-[var(--color-ink)]">{{ heading }}</h2>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            :data-testid="`filter-${cat}`"
            :aria-pressed="activeCategory === cat"
            class="min-h-[44px] inline-flex items-center text-sm font-medium cursor-pointer whitespace-nowrap bg-transparent border-0 border-b-2 transition-colors px-0"
            :class="
              activeCategory === cat
                ? 'text-[var(--color-ink)] border-[var(--color-accent)]'
                : 'text-[var(--color-muted)] border-transparent hover:text-[var(--color-ink)] hover:border-[var(--color-rule)]'
            "
            @click="selectCategory(cat)"
          >
            <span class="num">{{ cat }} ({{ formatIndex(getCategoryCount(cat)) }})</span>
          </button>
        </div>
      </div>

      <!-- Featured active project proof sheet -->
      <div
        v-if="selectedProject"
        data-testid="active-project-detail"
        class="crop sheet p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
      >
        <div class="lg:col-span-7 flex flex-col justify-between gap-6 min-w-0">
          <div class="space-y-4 min-w-0">
            <h3
              data-testid="active-project-title"
              class="text-2xl sm:text-3xl text-[var(--color-ink)] leading-[1.12]"
            >
              {{ selectedProject.title }}
            </h3>

            <div
              class="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-[var(--color-muted)] num"
            >
              <span>
                Selection {{ formatIndex(safeIndex + 1) }} of
                {{ formatIndex(filteredProjects.length) }}
              </span>
              <span aria-hidden="true">/</span>
              <span>{{ selectedProject.category }}</span>
              <span aria-hidden="true">/</span>
              <span>
                {{ selectedProject.private ? t.projects.privateBadge : t.projects.publicBadge }}
              </span>
            </div>

            <p class="text-base leading-[1.62] text-[var(--color-ink-2)] max-w-[58ch] pt-1">
              {{ selectedProject.description }}
            </p>
          </div>

          <div class="space-y-5">
            <ul class="flex flex-wrap gap-2 list-none p-0 m-0">
              <li
                v-for="tag in selectedProject.tags"
                :key="tag"
                class="px-2.5 py-1 text-xs font-medium text-[var(--color-ink-2)] bg-[var(--color-paper-2)] border border-[var(--color-rule)] rounded-[2px]"
              >
                {{ tag }}
              </li>
            </ul>

            <div
              v-if="selectedProject.github || selectedProject.demo"
              class="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                v-if="selectedProject.github"
                :href="selectedProject.github"
                target="_blank"
                rel="noopener noreferrer"
                class="btn crop crop--sm"
              >
                <span>{{ t.projects.viewSource }} (GitHub)</span>
                <ArrowUpRight class="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                v-if="selectedProject.demo"
                :href="selectedProject.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="btn crop crop--sm"
              >
                <span>{{ t.projects.liveDemo }}</span>
                <ArrowUpRight class="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <!-- Verified specification & migration readout panel -->
        <div class="lg:col-span-5 lg:border-l lg:border-[var(--color-rule)] lg:pl-10 min-w-0">
          <div class="guide-rule w-full mb-4" aria-hidden="true"></div>
          <div
            class="text-xs font-medium text-[var(--color-muted)] pb-3 border-b border-[var(--color-ink)]"
          >
            Recorded specification
          </div>
          <dl class="divide-y divide-[var(--color-rule)] m-0 text-sm">
            <div
              v-for="spec in activeSpecs"
              :key="spec.label"
              class="py-3 flex items-baseline justify-between gap-4"
            >
              <dt class="text-[var(--color-muted)] font-normal">{{ spec.label }}</dt>
              <dd class="m-0 text-[var(--color-ink)] font-medium text-right num">
                {{ spec.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Full project index -->
      <div>
        <div
          class="hidden md:grid grid-cols-12 gap-4 pb-3 px-4 border-b border-[var(--color-ink)] text-xs font-medium text-[var(--color-muted)]"
        >
          <span class="col-span-1">#</span>
          <span class="col-span-5">Project</span>
          <span class="col-span-4">Stack</span>
          <span class="col-span-2 text-right">Scope</span>
        </div>

        <div
          class="border-t md:border-t-0 border-[var(--color-ink)] divide-y divide-[var(--color-rule)] border-b border-b-[var(--color-rule)]"
        >
          <div
            v-for="(project, idx) in filteredProjects"
            :key="project.id"
            :data-testid="`project-row-${idx}`"
            class="relative grid grid-cols-1 md:grid-cols-12 gap-y-2 md:gap-x-4 md:items-center py-4 px-4 transition-colors cursor-pointer"
            :class="
              safeIndex === idx ? 'bg-[var(--color-paper-2)]' : 'hover:bg-[var(--color-paper-2)]/60'
            "
            @click="selectProject(idx)"
          >
            <div
              v-if="safeIndex === idx"
              aria-hidden="true"
              class="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--color-accent)]"
            ></div>

            <div class="flex items-center justify-between md:contents">
              <div class="md:col-span-1">
                <button
                  type="button"
                  :aria-label="`Inspect ${project.title}`"
                  :aria-pressed="safeIndex === idx"
                  class="min-h-[44px] min-w-[44px] -ml-2 px-2 inline-flex items-center justify-start text-xs font-medium num bg-transparent border-0 cursor-pointer whitespace-nowrap"
                  :class="
                    safeIndex === idx ? 'text-[var(--color-ink)]' : 'text-[var(--color-muted)]'
                  "
                  @click.stop="selectProject(idx)"
                >
                  {{ formatIndex(idx + 1) }}
                </button>
              </div>

              <span class="md:hidden text-xs font-medium">
                <a
                  v-if="project.github"
                  :href="project.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="studio-link inline-flex items-center gap-1 min-h-[44px] text-[var(--color-ink)] whitespace-nowrap"
                  @click.stop
                >
                  <span>GitHub</span>
                  <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  v-else-if="project.demo"
                  :href="project.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="studio-link inline-flex items-center gap-1 min-h-[44px] text-[var(--color-ink)] whitespace-nowrap"
                  @click.stop
                >
                  <span>Health</span>
                  <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <span v-else class="text-[var(--color-muted)]">{{ project.category }}</span>
              </span>
            </div>

            <div class="md:col-span-5 min-w-0">
              <span
                class="block font-display text-xl sm:text-[1.4rem] leading-[1.2] tracking-[-0.01em] text-[var(--color-ink)] break-words"
              >
                {{ project.title }}
              </span>
            </div>

            <div class="md:col-span-4 text-sm text-[var(--color-muted)] break-words min-w-0">
              {{ project.tags.slice(0, 3).join(', ') }}
            </div>

            <div class="hidden md:flex md:col-span-2 justify-end text-sm font-medium">
              <a
                v-if="project.github"
                :href="project.github"
                target="_blank"
                rel="noopener noreferrer"
                class="studio-link inline-flex items-center gap-1 min-h-[44px] text-[var(--color-ink)] whitespace-nowrap"
                @click.stop
              >
                <span>GitHub</span>
                <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                v-else-if="project.demo"
                :href="project.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="studio-link inline-flex items-center gap-1 min-h-[44px] text-[var(--color-ink)] whitespace-nowrap"
                @click.stop
              >
                <span>Health</span>
                <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <span v-else class="text-[var(--color-muted)] text-xs py-2">
                {{ project.category }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
