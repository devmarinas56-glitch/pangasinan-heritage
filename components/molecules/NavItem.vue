<!--
  MOLECULE: NavItem
  ─────────────────────────────────────────────────────
  Usage Context:
    Individual navigation link used inside the Header
    Navigation organism. Handles active state, keyboard
    focus rings, and optional dropdown sub-menu.

  Responsive Logic:
    - Desktop: horizontal pill-style link with hover underline.
    - Mobile: full-width stacked link inside the hamburger menu.
    - Active state is set via the `active` prop, driven by the
      current route in the parent organism.
-->
<template>
  <li class="nav-item" :class="{ 'nav-item--active': active }">
    <NuxtLink
      :to="href"
      class="nav-item__link"
      :aria-current="active ? 'page' : undefined"
      @click="$emit('navigate')"
    >
      <AtomBaseIcon
        v-if="icon"
        :name="icon"
        size="sm"
        :decorative="true"
        class="nav-item__icon"
      />
      <span class="nav-item__label">{{ label }}</span>
      <span v-if="badge" class="nav-item__badge" :aria-label="`${badge} new`">
        {{ badge }}
      </span>
    </NuxtLink>
  </li>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  href: string
  active?: boolean
  icon?: string
  badge?: string | number
}>()

defineEmits<{ (e: 'navigate'): void }>()
</script>

<style scoped>
.nav-item { list-style: none; }

/* ── Link ─────────────────────────────────────────── */
.nav-item__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-full);
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  text-decoration: none;
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast);
  white-space: nowrap;
  position: relative;
}

.nav-item__link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: var(--space-3);
  right: var(--space-3);
  height: 2px;
  background: var(--color-primary);
  transform: scaleX(0);
  transition: transform var(--transition-base);
  border-radius: var(--radius-full);
}

.nav-item__link:hover {
  color: var(--color-primary);
  background-color: var(--color-primary-light);
}

/* ── Active state ─────────────────────────────────── */
.nav-item--active .nav-item__link {
  color: var(--color-primary);
  font-weight: var(--font-semibold);
}
.nav-item--active .nav-item__link::after { transform: scaleX(1); }

/* ── Badge ────────────────────────────────────────── */
.nav-item__badge {
  background: var(--color-secondary);
  color: #fff;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  padding: 1px 6px;
  border-radius: var(--radius-full);
  line-height: 1.4;
}

/* ── Mobile full-width ────────────────────────────── */
@media (max-width: 767px) {
  .nav-item { width: 100%; }
  .nav-item__link {
    width: 100%;
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-lg);
    font-size: var(--text-lg);
  }
  .nav-item__link::after { display: none; }
  .nav-item--active .nav-item__link {
    background: var(--color-primary-light);
  }
}
</style>
