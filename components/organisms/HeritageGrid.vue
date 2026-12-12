<!--
  ORGANISM: HeritageGrid
  ─────────────────────────────────────────────────────
  Usage Context:
    The main content section listing all heritage sites.
    Combines the SearchForm molecule, category filter chips,
    and a responsive grid of HeritageCard molecules.
  Responsive Logic:
    - Columns come from repeat(auto-fill, minmax(min(100%, 320px), 1fr)),
      so the grid reflows without per-breakpoint media queries:
    - Mobile  (viewport < 712px):      1 column.
    - Tablet  (712px to 1071px):       2 columns (content width >= 664px).
    - Desktop (viewport >= 1072px):    3 columns (content width >= 1008px, max 1200px).
    - Category chips wrap onto extra rows; an empty state shows when no site matches.
-->
<template>
  <section
    id="heritage-grid"
    class="heritage-grid-section"
    aria-labelledby="grid-heading"
  >
    <div class="container">
      <!-- ── Section header ───────────────────────── -->
      <header class="heritage-grid-section__header">
        <AtomBaseTypography as="span" variant="overline" color="muted">
          Explore Pangasinan
        </AtomBaseTypography>
        <AtomBaseTypography as="h2" variant="h2" id="grid-heading">
          Heritage Sites
        </AtomBaseTypography>
        <AtomBaseTypography as="p" variant="body-lg" color="secondary" class="heritage-grid-section__subtitle">
          Discover the cultural treasures that define our province — from pristine islands to
          centuries-old lighthouses and healing natural springs.
        </AtomBaseTypography>
      </header>

      <!-- ── Search + filters row ─────────────────── -->
      <div class="heritage-grid-section__controls">
        <MoleculeSearchForm
          placeholder="Search heritage sites…"
          aria-label="Filter heritage sites"
          @search="onSearch"
          @input="onSearch"
        />

        <!-- Category filter chips -->
        <div class="heritage-grid-section__filters" role="group" aria-label="Filter by category">
          <button
            v-for="cat in categories"
            :key="cat.value"
            type="button"
            class="filter-chip"
            :class="{ 'filter-chip--active': activeCategory === cat.value }"
            :aria-pressed="activeCategory === cat.value"
            @click="setCategory(cat.value)"
          >
            <AtomBaseIcon :name="cat.icon" size="xs" :decorative="true" />
            {{ cat.label }}
          </button>
        </div>
      </div>

      <!-- ── Results meta ──────────────────────────── -->
      <AtomBaseTypography
        as="p"
        variant="body-sm"
        color="muted"
        aria-live="polite"
        aria-atomic="true"
        class="heritage-grid-section__count"
      >
        Showing {{ filteredSites.length }}
        {{ filteredSites.length === 1 ? 'site' : 'sites' }}
        <template v-if="activeCategory !== 'all'">
          in <strong>{{ categories.find(c => c.value === activeCategory)?.label }}</strong>
        </template>
        <template v-if="searchQuery">
          matching <strong>"{{ searchQuery }}"</strong>
        </template>
      </AtomBaseTypography>

      <!-- ── Grid ─────────────────────────────────── -->
      <div
        v-if="filteredSites.length"
        class="heritage-grid"
        role="list"
        :aria-label="`Heritage sites list, ${filteredSites.length} results`"
      >
        <div
          v-for="site in filteredSites"
          :key="site.id"
          class="heritage-grid__item"
          role="listitem"
        >
          <MoleculeHeritageCard v-bind="site" />
        </div>
      </div>

      <!-- ── Empty state ───────────────────────────── -->
      <div v-else class="heritage-grid-section__empty" role="status" aria-live="polite">
        <AtomBaseIcon name="search" size="xl" :decorative="true" class="heritage-grid-section__empty-icon" />
        <AtomBaseTypography as="p" variant="h4">No sites found</AtomBaseTypography>
        <AtomBaseTypography as="p" variant="body-md" color="secondary">
          Try a different keyword or clear the search filter.
        </AtomBaseTypography>
        <AtomBaseButton variant="outline" size="md" @click="clearFilters">
          Clear Filters
        </AtomBaseButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { heritageSites as sites } from '~/data/heritage-sites'

const categories = [
  { label: 'All',        value: 'all',        icon: 'map-pin'   as const },
  { label: 'Islands',    value: 'Island',      icon: 'waves'     as const },
  { label: 'Beaches',    value: 'Beach',       icon: 'waves'     as const },
  { label: 'Heritage',   value: 'Lighthouse',  icon: 'lighthouse'as const },
  { label: 'Springs',    value: 'Spring',      icon: 'sun'       as const },
  { label: 'Shrines',    value: 'Shrine',      icon: 'mountain'  as const },
  { label: 'Festivals',  value: 'Festival',    icon: 'star'      as const },
]

const searchQuery = ref('')
const activeCategory = ref('all')

const filteredSites = computed(() => {
  return sites.filter((site) => {
    const matchCat = activeCategory.value === 'all' || site.category === activeCategory.value
    const q = searchQuery.value.toLowerCase()
    const matchSearch = !q
      || site.name.toLowerCase().includes(q)
      || site.location.toLowerCase().includes(q)
      || site.description.toLowerCase().includes(q)
      || site.tags.some(t => t.includes(q))
    return matchCat && matchSearch
  })
})

function onSearch(q: string) { searchQuery.value = q }
function setCategory(cat: string) { activeCategory.value = cat }
function clearFilters() { searchQuery.value = ''; activeCategory.value = 'all' }
</script>

<style scoped>
/* ── Section wrapper ──────────────────────────────── */
.heritage-grid-section {
  padding-block: var(--space-16) var(--space-20);
  background: var(--color-surface-alt);
}

/* ── Header ───────────────────────────────────────── */
.heritage-grid-section__header {
  text-align: center;
  margin-bottom: var(--space-10);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.heritage-grid-section__subtitle { max-width: 44ch; }

/* ── Controls ─────────────────────────────────────── */
.heritage-grid-section__controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

/* ── Filter chips ─────────────────────────────────── */
.heritage-grid-section__filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2) var(--space-4);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-full);
  background: var(--color-surface);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition:
    border-color var(--transition-fast),
    background var(--transition-fast),
    color var(--transition-fast);
}

.filter-chip:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: var(--color-primary-light);
}

.filter-chip--active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-text-on-dark);
}

/* ── Count label ──────────────────────────────────── */
.heritage-grid-section__count { margin-bottom: var(--space-4); }

/* ── Grid ─────────────────────────────────────────── */
.heritage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: var(--space-6);
}

.heritage-grid__item { display: flex; }

/* ── Empty state ──────────────────────────────────── */
.heritage-grid-section__empty {
  text-align: center;
  padding: var(--space-16) var(--space-8);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}
.heritage-grid-section__empty-icon { color: var(--color-text-muted); opacity: 0.4; }
</style>
