<!--
  ATOM: BaseButton
  ─────────────────────────────────────────────────────
  Usage Context:
    The most fundamental interactive element. Used for primary
    CTAs ("Explore Now"), secondary actions ("Learn More"), and
    utility actions ("Back", "Search"). Renders a <button>, or a NuxtLink (<a>) when `href`
    is set, so semantics are always correct.

  Responsive Logic:
    - Mobile: full-width when `block` prop is true
    - Tablet/Desktop: auto width, side-by-side layout
    - Touch target meets WCAG 2.5.8 (≥ 24×24px, recommended 44×44px)
-->
<template>
  <component
    :is="href ? NuxtLink : 'button'"
    :to="href"
    :type="href ? undefined : type"
    :disabled="disabled || loading"
    :aria-disabled="disabled || loading"
    :aria-busy="loading"
    class="btn"
    :class="[
      `btn--${variant}`,
      `btn--${size}`,
      { 'btn--block': block, 'btn--loading': loading, 'btn--icon-only': iconOnly },
    ]"
    v-bind="$attrs"
  >
    <!-- Loading spinner -->
    <span v-if="loading" class="btn__spinner" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-linecap="round"
          stroke-dasharray="31.416" stroke-dashoffset="10" />
      </svg>
    </span>

    <!-- Leading icon slot -->
    <span v-if="$slots['icon-left'] && !loading" class="btn__icon btn__icon--left" aria-hidden="true">
      <slot name="icon-left" />
    </span>

    <!-- Label -->
    <span class="btn__label"><slot /></span>

    <!-- Trailing icon slot -->
    <span v-if="$slots['icon-right']" class="btn__icon btn__icon--right" aria-hidden="true">
      <slot name="icon-right" />
    </span>
  </component>
</template>

<script setup lang="ts">
// Internal links go through NuxtLink so they respect the app base URL (GitHub Pages sub-folder)
const NuxtLink = resolveComponent('NuxtLink')
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  iconOnly?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
  iconOnly: false,
})
</script>

<style scoped>
/* ── Base ─────────────────────────────────────────── */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: 2px solid transparent;
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-weight: var(--font-semibold);
  letter-spacing: 0.01em;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast),
    box-shadow var(--transition-fast),
    transform var(--transition-fast);
  -webkit-user-select: none;
  user-select: none;
}

.btn:active:not(:disabled) { transform: scale(0.97); }

.btn:disabled,
.btn[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

/* ── Sizes ────────────────────────────────────────── */
.btn--sm {
  font-size: var(--text-sm);
  padding: var(--space-2) var(--space-4);
  min-height: 2rem;
}
.btn--md {
  font-size: var(--text-base);
  padding: var(--space-3) var(--space-6);
  min-height: 2.75rem;
}
.btn--lg {
  font-size: var(--text-lg);
  padding: var(--space-4) var(--space-8);
  min-height: 3.25rem;
}

/* ── Block ────────────────────────────────────────── */
.btn--block { width: 100%; }

/* ── Variants ─────────────────────────────────────── */
.btn--primary {
  background-color: var(--color-primary);
  color: var(--color-text-on-dark);
  border-color: var(--color-primary);
}
.btn--primary:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
  box-shadow: var(--shadow-md);
}

.btn--secondary {
  background-color: var(--color-secondary-dark);
  color: var(--color-text-on-dark);
  border-color: var(--color-secondary-dark);
}
.btn--secondary:hover:not(:disabled) {
  background-color: var(--color-secondary-dark);
  border-color: var(--color-secondary-dark);
  box-shadow: var(--shadow-md);
}

.btn--outline {
  background-color: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}
.btn--outline:hover:not(:disabled) {
  background-color: var(--color-primary-light);
}

.btn--ghost {
  background-color: transparent;
  color: var(--color-primary);
  border-color: transparent;
}
.btn--ghost:hover:not(:disabled) {
  background-color: var(--color-primary-light);
}

.btn--danger {
  background-color: var(--color-error);
  color: var(--color-text-on-dark);
  border-color: var(--color-error);
}

/* ── Loading spinner ──────────────────────────────── */
.btn__spinner svg {
  width: 1.125em;
  height: 1.125em;
  animation: btn-spin 0.8s linear infinite;
}
@keyframes btn-spin { to { transform: rotate(360deg); } }

/* ── Icon sizing ──────────────────────────────────── */
.btn__icon { display: inline-flex; flex-shrink: 0; }
.btn--sm .btn__icon { width: 0.875rem; height: 0.875rem; }
.btn--md .btn__icon { width: 1rem;     height: 1rem;     }
.btn--lg .btn__icon { width: 1.25rem;  height: 1.25rem;  }

/* Icon-only: equal padding for circle shape */
.btn--icon-only.btn--sm  { width: 2rem;    padding: 0; }
.btn--icon-only.btn--md  { width: 2.75rem; padding: 0; }
.btn--icon-only.btn--lg  { width: 3.25rem; padding: 0; }
</style>
