<template>
  <div class="ds container">
    <header class="ds__intro">
      <AtomBaseTypography as="span" variant="overline" color="muted">Atomic Design System</AtomBaseTypography>
      <AtomBaseTypography as="h1" variant="h1">Pangasinan Heritage Component Library</AtomBaseTypography>
      <AtomBaseTypography as="p" variant="body-lg" color="secondary">
        A live preview of every atom, molecule and organism used on this site.
      </AtomBaseTypography>
    </header>

    <!-- ── ATOMS ───────────────────────────────────────── -->
    <section id="ds-button" class="ds__section" aria-labelledby="h-button">
      <AtomBaseTypography as="h2" id="h-button" variant="h3">Atom: Button</AtomBaseTypography>
      <div class="ds__row">
        <AtomBaseButton variant="primary">Primary</AtomBaseButton>
        <AtomBaseButton variant="secondary">Secondary</AtomBaseButton>
        <AtomBaseButton variant="outline">Outline</AtomBaseButton>
        <AtomBaseButton variant="ghost">Ghost</AtomBaseButton>
        <AtomBaseButton variant="danger">Danger</AtomBaseButton>
      </div>
      <div class="ds__row">
        <AtomBaseButton size="sm">Small</AtomBaseButton>
        <AtomBaseButton size="md">Medium</AtomBaseButton>
        <AtomBaseButton size="lg">
          Large with icon
          <template #icon-right><AtomBaseIcon name="arrow-right" /></template>
        </AtomBaseButton>
        <AtomBaseButton :loading="true">Loading</AtomBaseButton>
        <AtomBaseButton :disabled="true">Disabled</AtomBaseButton>
      </div>
      <AtomBaseButton :block="true" variant="secondary">Block button (full width)</AtomBaseButton>
    </section>

    <section id="ds-typography" class="ds__section" aria-labelledby="h-typo">
      <AtomBaseTypography as="h2" id="h-typo" variant="h3">Atom: Typography</AtomBaseTypography>
      <div class="ds__stack">
        <AtomBaseTypography v-for="v in typeScale" :key="v" as="p" :variant="v">
          {{ v }}: Hundred Islands
        </AtomBaseTypography>
      </div>
    </section>

    <section id="ds-colors" class="ds__section" aria-labelledby="h-colors">
      <AtomBaseTypography as="h2" id="h-colors" variant="h3">Atom: Color Tokens</AtomBaseTypography>
      <ul class="ds__swatches" role="list">
        <li v-for="c in colors" :key="c.token" class="ds__swatch">
          <span class="ds__swatch-chip" :style="{ background: `var(${c.token})` }" aria-hidden="true" />
          <code>{{ c.token }}</code>
          <span class="ds__swatch-hex">{{ c.hex }} · {{ c.use }}</span>
        </li>
      </ul>
    </section>

    <section id="ds-icon" class="ds__section" aria-labelledby="h-icon">
      <AtomBaseTypography as="h2" id="h-icon" variant="h3">Atom: Icon</AtomBaseTypography>
      <ul class="ds__icons" role="list">
        <li v-for="i in icons" :key="i">
          <AtomBaseIcon :name="i" size="lg" />
          <code>{{ i }}</code>
        </li>
      </ul>
      <div class="ds__row">
        <AtomBaseIcon v-for="s in sizes" :key="s" name="star" :size="s" />
        <AtomBaseIcon name="info" size="lg" :decorative="false" label="Information" />
      </div>
    </section>

    <section id="ds-image" class="ds__section" aria-labelledby="h-image">
      <AtomBaseTypography as="h2" id="h-image" variant="h3">Atom: Image</AtomBaseTypography>
      <div class="ds__images">
        <figure v-for="a in aspects" :key="a">
          <AtomBaseImage src="/images/sites/hundred-islands.svg" alt="Illustration of the Hundred Islands" :aspect="a" :rounded="true" />
          <figcaption><code>aspect="{{ a }}"</code></figcaption>
        </figure>
      </div>
    </section>

    <!-- ── MOLECULES ───────────────────────────────────── -->
    <section id="ds-card" class="ds__section" aria-labelledby="h-card">
      <AtomBaseTypography as="h2" id="h-card" variant="h3">Molecule: Heritage Card</AtomBaseTypography>
      <div class="ds__card-demo">
        <MoleculeHeritageCard v-bind="sampleSite" />
      </div>
    </section>

    <section id="ds-search" class="ds__section" aria-labelledby="h-search">
      <AtomBaseTypography as="h2" id="h-search" variant="h3">Molecule: Search Form</AtomBaseTypography>
      <MoleculeSearchForm @search="lastSearch = $event" />
      <MoleculeSearchForm :compact="true" placeholder="Compact variant…" aria-label="Compact search" @search="lastSearch = $event" />
      <AtomBaseTypography as="p" variant="body-sm" color="secondary" aria-live="polite">
        Last search: {{ lastSearch || '(none)' }}
      </AtomBaseTypography>
    </section>

    <section id="ds-navitem" class="ds__section" aria-labelledby="h-nav">
      <AtomBaseTypography as="h2" id="h-nav" variant="h3">Molecule: Navigation Item</AtomBaseTypography>
      <ul class="ds__row" role="list">
        <MoleculeNavItem label="Home" href="/" icon="home" />
        <MoleculeNavItem label="Design System" href="/design-system" icon="star" :active="true" />
        <MoleculeNavItem label="Events" href="#ds-navitem" icon="info" badge="3" />
      </ul>
    </section>

    <!-- ── ORGANISMS ───────────────────────────────────── -->
    <section id="ds-header" class="ds__section" aria-labelledby="h-header">
      <AtomBaseTypography as="h2" id="h-header" variant="h3">Organism: Header Navigation</AtomBaseTypography>
      <AtomBaseTypography as="p" variant="body-md" color="secondary">
        The site header at the top of this page is the live Header Navigation organism.
        Resize the window below 768px to see the hamburger menu and slide-in drawer.
      </AtomBaseTypography>
    </section>
  </div>

  <section id="ds-grid" aria-label="Organism: Heritage Grid preview">
    <OrganismHeritageGrid />
  </section>
</template>

<script setup lang="ts">
import { heritageSites } from '~/data/heritage-sites'

useHead({ title: 'Design System – Pangasinan Heritage' })

const typeScale = ['display-xl', 'display-lg', 'display-md', 'h1', 'h2', 'h3', 'h4',
  'body-lg', 'body-md', 'body-sm', 'caption', 'overline', 'label'] as const

const colors = [
  { token: '--color-primary', hex: '#0d6e5e', use: 'brand, links, primary buttons' },
  { token: '--color-primary-dark', hex: '#094e43', use: 'hover states' },
  { token: '--color-primary-light', hex: '#e6f4f1', use: 'tinted backgrounds' },
  { token: '--color-secondary', hex: '#e07b39', use: 'decorative accents only' },
  { token: '--color-secondary-dark', hex: '#a34a14', use: 'secondary buttons' },
  { token: '--color-accent', hex: '#f5c842', use: 'highlights on dark' },
  { token: '--color-text-primary', hex: '#1a1a2e', use: 'body text' },
  { token: '--color-text-secondary', hex: '#4a5568', use: 'supporting text' },
  { token: '--color-text-muted', hex: '#5f6b7a', use: 'captions' },
  { token: '--color-surface-alt', hex: '#f8f9fa', use: 'section backgrounds' },
  { token: '--color-border', hex: '#dee2e6', use: 'dividers' },
  { token: '--color-error', hex: '#c62828', use: 'errors' },
]

const icons = ['map-pin', 'search', 'menu', 'close', 'arrow-right', 'arrow-left', 'chevron-down',
  'clock', 'star', 'sun', 'waves', 'mountain', 'lighthouse', 'info', 'phone', 'mail',
  'facebook', 'instagram', 'home'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const aspects = ['square', 'video', 'wide', 'portrait'] as const

const { id: _id, tags: _tags, ...sampleSite } = heritageSites[0]!
const lastSearch = ref('')
</script>

<style scoped>
.ds { padding-block: var(--space-12); }
.ds__intro { display: grid; gap: var(--space-3); margin-bottom: var(--space-10); }
.ds__section {
  display: grid;
  gap: var(--space-4);
  padding-block: var(--space-8);
  border-top: 1px solid var(--color-border);
}
.ds__row { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; list-style: none; padding: 0; }
.ds__stack { display: grid; gap: var(--space-2); }
.ds__swatches {
  list-style: none; padding: 0; display: grid; gap: var(--space-3);
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
}
.ds__swatch { display: grid; gap: var(--space-1); font-size: var(--text-sm); }
.ds__swatch-chip { height: 4rem; border-radius: var(--radius-md); border: 1px solid var(--color-border); }
.ds__swatch-hex { color: var(--color-text-secondary); }
.ds__icons {
  list-style: none; padding: 0; display: grid; gap: var(--space-3);
  grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
}
.ds__icons li {
  display: grid; justify-items: center; gap: var(--space-2); padding: var(--space-3);
  border: 1px solid var(--color-border); border-radius: var(--radius-md); font-size: var(--text-xs);
}
.ds__images {
  display: grid; gap: var(--space-4);
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr));
}
.ds__images figcaption { margin-top: var(--space-2); font-size: var(--text-sm); }
.ds__card-demo { max-width: 24rem; }
</style>
