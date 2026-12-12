<template>
  <div>
    <!-- ── Hero Section ──────────────────────────────────── -->
    <section class="hero" aria-labelledby="hero-heading">
      <!-- Background image with overlay -->
      <div class="hero__bg" aria-hidden="true">
        <img
          :src="asset('/images/sites/hundred-islands.svg')"
          alt=""
          class="hero__bg-img"
          loading="eager"
          decoding="sync"
          fetchpriority="high"
        />
        <div class="hero__overlay" />
      </div>

      <div class="container hero__content">
        <!-- Pre-heading badge -->
        <div class="hero__badge">
          <AtomBaseIcon name="map-pin" size="sm" :decorative="true" />
          Pangasinan Province, Philippines
        </div>

        <!-- Heading -->
        <AtomBaseTypography
          as="h1"
          id="hero-heading"
          variant="display-xl"
          color="on-dark"
          class="hero__heading"
        >
          Discover Pangasinan's
          <em class="hero__heading-em">Heritage</em>
        </AtomBaseTypography>

        <!-- Subheading -->
        <AtomBaseTypography as="p" variant="body-lg" color="on-dark" class="hero__sub">
          Explore iconic heritage sites — from the pristine Hundred Islands to the
          historic Bolinao Lighthouse and the soothing Balungao Hot Spring.
        </AtomBaseTypography>

        <!-- CTA buttons -->
        <div class="hero__ctas">
          <AtomBaseButton href="#heritage-grid" variant="primary" size="lg">
            Explore Sites
            <template #icon-right>
              <AtomBaseIcon name="arrow-right" size="md" :decorative="true" />
            </template>
          </AtomBaseButton>
          <AtomBaseButton href="/about" variant="outline" size="lg" class="hero__cta-secondary">
            About Pangasinan Tourism
          </AtomBaseButton>
        </div>

        <!-- Inline search -->
        <div class="hero__search">
          <MoleculeSearchForm
            placeholder="Search for a heritage site…"
            aria-label="Quick search heritage sites"
            @search="onHeroSearch"
          />
        </div>
      </div>

      <!-- Scroll indicator -->
      <a href="#heritage-grid" class="hero__scroll" aria-label="Scroll to heritage sites">
        <AtomBaseIcon name="chevron-down" size="lg" :decorative="true" />
      </a>
    </section>

    <!-- ── Stats bar ─────────────────────────────────────── -->
    <section class="stats-bar" aria-label="Tourism highlights">
      <div class="container stats-bar__inner">
        <div v-for="stat in stats" :key="stat.label" class="stat-item">
          <AtomBaseTypography as="span" variant="display-md" color="primary" class="stat-item__value">
            {{ stat.value }}
          </AtomBaseTypography>
          <AtomBaseTypography as="span" variant="body-sm" color="secondary">
            {{ stat.label }}
          </AtomBaseTypography>
        </div>
      </div>
    </section>

    <!-- ── Heritage Grid Organism ─────────────────────────── -->
    <OrganismHeritageGrid />

    <!-- ── Feature callout ───────────────────────────────── -->
    <section class="feature-callout" aria-labelledby="callout-heading">
      <div class="container feature-callout__inner">
        <div class="feature-callout__text">
          <AtomBaseTypography as="span" variant="overline" color="muted">
            Plan Your Trip
          </AtomBaseTypography>
          <AtomBaseTypography as="h2" id="callout-heading" variant="h2">
            Ready to experience the beauty of Pangasinan?
          </AtomBaseTypography>
          <AtomBaseTypography as="p" variant="body-lg" color="secondary">
            Our tourism office can help you craft the perfect itinerary, arrange
            guided tours, and connect you with local accommodations.
          </AtomBaseTypography>
          <div class="feature-callout__ctas">
            <AtomBaseButton href="/contact" variant="primary" size="lg">
              Get in Touch
              <template #icon-right>
                <AtomBaseIcon name="arrow-right" size="md" :decorative="true" />
              </template>
            </AtomBaseButton>
            <AtomBaseButton href="/about" variant="ghost" size="lg">
              About the Office
            </AtomBaseButton>
          </div>
        </div>

        <div class="feature-callout__image-grid" aria-hidden="true">
          <AtomBaseImage
            src="/images/sites/hundred-islands.svg"
            alt=""
            aspect="square"
            :rounded="true"
            class="feature-callout__img feature-callout__img--large"
          />
          <AtomBaseImage
            src="/images/sites/bolinao-lighthouse.svg"
            alt=""
            aspect="square"
            :rounded="true"
            class="feature-callout__img"
          />
          <AtomBaseImage
            src="/images/sites/manaoag-shrine.svg"
            alt=""
            aspect="square"
            :rounded="true"
            class="feature-callout__img"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const asset = useAsset()
useHead({ title: 'Pangasinan Heritage – Discover the Province' })
const stats = [
  { value: '124',  label: 'Islands in Alaminos' },
  { value: '48',   label: 'Towns and Cities' },
  { value: '6',    label: 'Heritage Sites' },
  { value: '400+', label: 'Years of History' },
]

function onHeroSearch(q: string) {
  if (q) {
    const el = document.getElementById('heritage-grid')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style scoped>
/* ── Hero ──────────────────────────────────────────── */
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.hero__bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
.hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(9, 30, 26, 0.82) 0%,
    rgba(9, 30, 26, 0.55) 60%,
    rgba(9, 30, 26, 0.35) 100%
  );
}

.hero__content {
  position: relative;
  z-index: 1;
  padding-top: calc(var(--header-height) + var(--space-12));
  padding-bottom: var(--space-20);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  max-width: 52rem;
}

/* Badge */
.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  color: rgba(255,255,255,0.9);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
  border: 1px solid rgba(255,255,255,0.2);
  width: fit-content;
}

.hero__heading { line-height: 1.15; }
.hero__heading-em {
  font-style: normal;
  color: var(--color-accent);
}

.hero__sub {
  max-width: 42ch;
  opacity: 0.9;
}

.hero__ctas {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
}
.hero__cta-secondary {
  border-color: rgba(255,255,255,0.6) !important;
  color: white !important;
}
.hero__cta-secondary:hover {
  background: rgba(255,255,255,0.15) !important;
}

.hero__search { max-width: 32rem; }

/* Scroll indicator */
.hero__scroll {
  position: absolute;
  bottom: var(--space-8);
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  animation: bounce 2s ease infinite;
  display: flex;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(6px); }
}

/* ── Stats bar ─────────────────────────────────────── */
.stats-bar {
  background: var(--color-primary);
  padding-block: var(--space-8);
}
.stats-bar__inner {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
  text-align: center;
}
@media (min-width: 640px) {
  .stats-bar__inner { grid-template-columns: repeat(4, 1fr); }
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
}
.stat-item__value { color: white !important; }
.stat-item :last-child { color: rgba(255,255,255,0.92) !important; } /* 5.6:1 on teal */

/* ── Feature callout ───────────────────────────────── */
.feature-callout {
  padding-block: var(--space-16) var(--space-20);
  background: var(--color-surface);
}

.feature-callout__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-10);
  align-items: center;
}

@media (min-width: 768px) {
  .feature-callout__inner {
    grid-template-columns: 1fr 1fr;
  }
}

.feature-callout__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.feature-callout__ctas {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
  margin-top: var(--space-2);
}

.feature-callout__image-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: var(--space-3);
}

.feature-callout__img--large {
  grid-row: 1 / 3;
  grid-column: 1;
}

.feature-callout__img {
  overflow: hidden;
}
</style>
