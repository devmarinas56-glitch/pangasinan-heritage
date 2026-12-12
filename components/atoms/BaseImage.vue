<!--
  ATOM: BaseImage
  ─────────────────────────────────────────────────────
  Usage Context:
    Wraps every <img> on the site. Provides lazy loading,
    aspect-ratio enforcement, and a graceful placeholder/fallback
    so layout never shifts after load (no CLS). Used by Heritage
    Card, Hero, and Gallery components.

  Responsive Logic:
    - Aspect ratio is preserved via the `aspect` prop.
    - `object-fit` ensures images fill the container without distortion.
    - Native `loading="lazy"` defers off-screen images, saving data on 3G.
    - `sizes` and `srcset` can be passed through `$attrs` for art direction.
-->
<template>
  <figure
    class="base-image"
    :class="[`base-image--${aspect}`, { 'base-image--rounded': rounded }]"
    :style="maxWidth ? { maxWidth } : {}"
  >
    <img
      :src="asset(src)"
      :alt="alt"
      :loading="lazy ? 'lazy' : 'eager'"
      :decoding="lazy ? 'async' : 'sync'"
      :width="width"
      :height="height"
      class="base-image__img"
      :class="{ 'base-image__img--cover': fit === 'cover', 'base-image__img--contain': fit === 'contain' }"
      v-bind="$attrs"
      @error="onError"
    />
    <!-- Caption slot (optional) -->
    <figcaption v-if="$slots.caption" class="base-image__caption">
      <slot name="caption" />
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  src: string
  alt: string
  aspect?: 'auto' | 'square' | 'video' | 'portrait' | 'wide'
  fit?: 'cover' | 'contain'
  lazy?: boolean
  rounded?: boolean
  maxWidth?: string
  width?: number | string
  height?: number | string
  fallbackSrc?: string
}>(), {
  aspect: 'video',
  fit: 'cover',
  lazy: true,
  rounded: false,
  fallbackSrc: '/images/placeholder.svg',
})

const asset = useAsset()
function onError(e: Event) {
  const img = e.target as HTMLImageElement
  const fallback = asset(props.fallbackSrc)
  if (props.fallbackSrc && !img.src.endsWith(fallback)) {
    img.src = fallback
  }
}
</script>

<style scoped>
.base-image { position: relative; overflow: hidden; }

/* Aspect ratios */
.base-image--auto    { aspect-ratio: auto; }
.base-image--square  { aspect-ratio: 1 / 1; }
.base-image--video   { aspect-ratio: 16 / 9; }
.base-image--portrait{ aspect-ratio: 3 / 4; }
.base-image--wide    { aspect-ratio: 21 / 9; }

.base-image--rounded { border-radius: var(--radius-xl); }

.base-image__img {
  width: 100%;
  height: 100%;
}
.base-image__img--cover   { object-fit: cover; }
.base-image__img--contain { object-fit: contain; }

.base-image__caption {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-align: center;
}
</style>
