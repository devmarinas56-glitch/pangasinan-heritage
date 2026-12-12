<template>
  <div>
    <!-- Page hero -->
    <section class="page-hero page-hero--teal" aria-labelledby="about-heading">
      <div class="container page-hero__content">
        <AtomBaseTypography as="span" variant="overline" color="muted">Who We Are</AtomBaseTypography>
        <AtomBaseTypography as="h1" id="about-heading" variant="display-lg" color="on-dark">
          About the Pangasinan Tourism Office
        </AtomBaseTypography>
        <AtomBaseTypography as="p" variant="body-lg" color="on-dark" style="opacity:0.85; max-width:48ch">
          We are dedicated to preserving and promoting the province's rich cultural and natural heritage
          for present and future generations.
        </AtomBaseTypography>
      </div>
    </section>

    <!-- Mission/Vision -->
    <section class="section" aria-labelledby="mission-heading">
      <div class="container content-two-col">
        <div>
          <AtomBaseTypography as="h2" id="mission-heading" variant="h2">Our Mission</AtomBaseTypography>
          <AtomBaseTypography as="p" variant="body-lg" color="secondary" style="margin-top:var(--space-4)">
            To develop sustainable tourism that uplifts local communities, preserves cultural heritage,
            and delivers authentic experiences to every visitor.
          </AtomBaseTypography>
        </div>
        <div>
          <AtomBaseTypography as="h2" variant="h2">Our Vision</AtomBaseTypography>
          <AtomBaseTypography as="p" variant="body-lg" color="secondary" style="margin-top:var(--space-4)">
            Pangasinan as a world-class cultural and eco-tourism destination — celebrated for its
            natural beauty, warm hospitality, and vibrant heritage.
          </AtomBaseTypography>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="section section--alt" aria-labelledby="values-heading">
      <div class="container">
        <header style="text-align:center; margin-bottom:var(--space-10)">
          <AtomBaseTypography as="h2" id="values-heading" variant="h2">What We Stand For</AtomBaseTypography>
        </header>
        <div class="values-grid">
          <div v-for="val in values" :key="val.title" class="value-card">
            <span class="value-card__icon" aria-hidden="true">{{ val.emoji }}</span>
            <AtomBaseTypography as="h3" variant="h4">{{ val.title }}</AtomBaseTypography>
            <AtomBaseTypography as="p" variant="body-sm" color="secondary">{{ val.desc }}</AtomBaseTypography>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section" aria-labelledby="cta-about-heading">
      <div class="container" style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:var(--space-5)">
        <AtomBaseTypography as="h2" id="cta-about-heading" variant="h2">Ready to explore?</AtomBaseTypography>
        <AtomBaseTypography as="p" variant="body-lg" color="secondary">
          Start your heritage journey today.
        </AtomBaseTypography>
        <AtomBaseButton href="/#heritage-grid" variant="primary" size="lg">
          View All Sites
          <template #icon-right>
            <AtomBaseIcon name="arrow-right" size="md" :decorative="true" />
          </template>
        </AtomBaseButton>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const values = [
  { emoji: '🌿', title: 'Sustainability', desc: 'We promote eco-friendly tourism that protects Pangasinan\'s natural resources.' },
  { emoji: '🏛', title: 'Heritage',       desc: 'We safeguard historical sites and cultural traditions for future generations.' },
  { emoji: '🤝', title: 'Community',      desc: 'We ensure tourism benefits reach local communities and indigenous peoples.' },
  { emoji: '♿', title: 'Inclusivity',    desc: 'We design accessible experiences so every visitor can enjoy our province.' },
]

useHead({ title: 'About – Pangasinan Heritage' })
</script>

<style scoped>
.page-hero {
  padding-block: calc(var(--header-height) + var(--space-12)) var(--space-16);
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
}
.page-hero__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 44rem;
}

.section { padding-block: var(--space-16); }
.section--alt { background: var(--color-surface-alt); }

.content-two-col {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-10);
}
@media (min-width: 768px) {
  .content-two-col { grid-template-columns: 1fr 1fr; }
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
  gap: var(--space-6);
}
.value-card {
  background: var(--color-surface);
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.value-card__icon { font-size: 2.5rem; }
</style>
