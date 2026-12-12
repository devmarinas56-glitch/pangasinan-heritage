<!--
  MOLECULE: HeritageCard
  ─────────────────────────────────────────────────────
  Usage Context:
    "The Heritage Card is used exclusively for displaying tourist
    site previews in a responsive heritage-site grid."
    It combines BaseImage + BaseTypography + BaseButton atoms.

  Responsive Logic:
    - Mobile  (<640px):  full-width, stacked layout, image top.
    - Tablet  (640px+):  2-column grid (controlled by parent).
    - Desktop (1024px+): 3-column grid (controlled by parent).
    - Card height is auto; image has a fixed aspect-ratio (16:9)
      so the grid stays aligned without JS.
    - Tag badges wrap gracefully on narrow screens.
-->
<template>
  <article
    class="heritage-card"
    :aria-label="`Heritage site: ${name}`"
  >
    <!-- Image -->
    <div class="heritage-card__media">
      <AtomBaseImage
        :src="image"
        :alt="`Photo of ${name}`"
        aspect="video"
        fit="cover"
        lazy
        class="heritage-card__image"
      />
      <!-- Category badge -->
      <span class="heritage-card__badge" :style="{ backgroundColor: badgeColor }">
        <AtomBaseIcon :name="categoryIcon" size="xs" :decorative="true" />
        {{ category }}
      </span>
    </div>

    <!-- Content -->
    <div class="heritage-card__body">
      <!-- Overline: location -->
      <AtomBaseTypography as="span" variant="overline" color="muted" class="heritage-card__location">
        <AtomBaseIcon name="map-pin" size="xs" :decorative="true" />
        {{ location }}
      </AtomBaseTypography>

      <!-- Title -->
      <AtomBaseTypography as="h3" variant="h3" class="heritage-card__title">
        {{ name }}
      </AtomBaseTypography>

      <!-- Description -->
      <AtomBaseTypography as="p" variant="body-sm" color="secondary" class="heritage-card__desc">
        {{ description }}
      </AtomBaseTypography>

      <!-- Meta row -->
      <div class="heritage-card__meta" aria-label="Site details">
        <span class="heritage-card__meta-item">
          <AtomBaseIcon name="clock" size="xs" :decorative="true" />
          {{ visitHours }}
        </span>
        <span class="heritage-card__meta-item">
          <AtomBaseIcon name="star" size="xs" :decorative="true" />
          {{ rating }}
        </span>
      </div>

      <!-- CTA -->
      <AtomBaseButton
        :href="link"
        variant="outline"
        size="sm"
        class="heritage-card__cta"
        :aria-label="`Explore ${name}`"
      >
        Explore
        <template #icon-right>
          <AtomBaseIcon name="arrow-right" size="sm" :decorative="true" />
        </template>
      </AtomBaseButton>
    </div>
  </article>
</template>

<script setup lang="ts">
type CategoryIcon = 'waves' | 'lighthouse' | 'sun' | 'mountain' | 'map-pin' | 'star'

const props = withDefaults(defineProps<{
  name: string
  location: string
  description: string
  image: string
  category: string
  categoryIcon?: CategoryIcon
  badgeColor?: string
  visitHours?: string
  rating?: string
  link?: string
}>(), {
  categoryIcon: 'map-pin',
  badgeColor: '#0d6e5e',
  visitHours: 'Open daily',
  rating: '4.8',
  link: '#',
})
</script>

<style scoped>
/* ── Card shell ───────────────────────────────────── */
.heritage-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-base), transform var(--transition-base);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.heritage-card:hover,
.heritage-card:focus-within {
  box-shadow: var(--shadow-xl);
  transform: translateY(-4px);
}

/* ── Media wrapper ────────────────────────────────── */
.heritage-card__media {
  position: relative;
  overflow: hidden;
}

/* Zoom image on card hover */
.heritage-card:hover .heritage-card__image :deep(img),
.heritage-card:focus-within .heritage-card__image :deep(img) {
  transform: scale(1.05);
  transition: transform 0.5s ease;
}
.heritage-card__image :deep(img) { transition: transform 0.5s ease; }

/* ── Badge ────────────────────────────────────────── */
.heritage-card__badge {
  position: absolute;
  top: var(--space-3);
  left: var(--space-3);
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  color: #fff;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-full);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  backdrop-filter: blur(4px);
}

/* ── Body ─────────────────────────────────────────── */
.heritage-card__body {
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  flex: 1;
}

/* ── Location ─────────────────────────────────────── */
.heritage-card__location {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}

/* ── Title ────────────────────────────────────────── */
.heritage-card__title {
  font-size: var(--text-xl);
  margin: 0;
  /* clamp to 2 lines */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ── Description ──────────────────────────────────── */
.heritage-card__desc {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

/* ── Meta ─────────────────────────────────────────── */
.heritage-card__meta {
  display: flex;
  gap: var(--space-4);
  flex-wrap: wrap;
}
.heritage-card__meta-item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

/* ── CTA ──────────────────────────────────────────── */
.heritage-card__cta { align-self: flex-start; margin-top: auto; }
</style>
