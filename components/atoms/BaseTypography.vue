<!--
  ATOM: BaseTypography
  ─────────────────────────────────────────────────────
  Usage Context:
    Wraps all text rendering on the site. Ensures consistent
    type scale, font family, weight, and colour usage. Renders
    any HTML text element via the `as` prop so semantic meaning
    is always preserved (h1–h6, p, span, label, etc.).

  Responsive Logic:
    - Display sizes (display-xl, display-lg) scale down on
      mobile via clamp() so they never overflow small viewports.
    - Body copy uses relative units so it respects the user's
      browser font-size preference (WCAG 1.4.4).
-->
<template>
  <component
    :is="as"
    class="typo"
    :class="[`typo--${variant}`, colorClass, { 'typo--truncate': truncate }]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  as?: string
  variant?: 'display-xl' | 'display-lg' | 'display-md' | 'h1' | 'h2' | 'h3' | 'h4'
          | 'body-lg' | 'body-md' | 'body-sm' | 'caption' | 'overline' | 'label'
  color?: 'primary' | 'secondary' | 'muted' | 'on-dark' | 'accent' | 'inherit'
  truncate?: boolean
}>(), {
  as: 'p',
  variant: 'body-md',
  color: 'primary',
  truncate: false,
})

const colorClass = computed(() => `typo--color-${props.color}`)
</script>

<style scoped>
/* ── Display sizes (fluid scaling with clamp) ─────── */
.typo--display-xl {
  font-family: var(--font-display);
  font-size: clamp(var(--text-3xl), 5vw, var(--text-5xl));
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}
.typo--display-lg {
  font-family: var(--font-display);
  font-size: clamp(var(--text-2xl), 4vw, var(--text-4xl));
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}
.typo--display-md {
  font-family: var(--font-display);
  font-size: clamp(var(--text-xl), 3vw, var(--text-3xl));
  font-weight: var(--font-semibold);
  line-height: var(--leading-tight);
}

/* ── Heading sizes ────────────────────────────────── */
.typo--h1 { font-family: var(--font-display); font-size: var(--text-4xl); font-weight: var(--font-bold); line-height: var(--leading-tight); }
.typo--h2 { font-family: var(--font-display); font-size: var(--text-3xl); font-weight: var(--font-bold); line-height: var(--leading-tight); }
.typo--h3 { font-family: var(--font-display); font-size: var(--text-2xl); font-weight: var(--font-semibold); line-height: var(--leading-tight); }
.typo--h4 { font-family: var(--font-body);    font-size: var(--text-xl);  font-weight: var(--font-semibold); line-height: var(--leading-tight); }

/* ── Body sizes ───────────────────────────────────── */
.typo--body-lg  { font-size: var(--text-lg);  line-height: var(--leading-relaxed); }
.typo--body-md  { font-size: var(--text-base); line-height: var(--leading-normal); }
.typo--body-sm  { font-size: var(--text-sm);   line-height: var(--leading-normal); }
.typo--caption  { font-size: var(--text-xs);   line-height: var(--leading-normal); }

/* ── Special styles ───────────────────────────────── */
.typo--overline {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: var(--leading-normal);
}
.typo--label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  line-height: var(--leading-tight);
}

/* ── Colours ──────────────────────────────────────── */
.typo--color-primary  { color: var(--color-text-primary); }
.typo--color-secondary{ color: var(--color-text-secondary); }
.typo--color-muted    { color: var(--color-text-muted); }
.typo--color-on-dark  { color: var(--color-text-on-dark); }
.typo--color-accent   { color: var(--color-secondary); }
.typo--color-inherit  { color: inherit; }

/* ── Truncation ───────────────────────────────────── */
.typo--truncate {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
