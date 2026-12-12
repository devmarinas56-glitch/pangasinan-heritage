<!--
  ATOM: BaseIcon
  ─────────────────────────────────────────────────────
  Usage Context:
    Inline SVG icon sprite. All icons are defined inside this
    component so no external icon font is loaded (saves ~30 KB
    on 3G connections). Used everywhere: navigation, cards,
    buttons, badges.

  Responsive Logic:
    - Size is controlled by the `size` prop (sm/md/lg/xl) and
      inherits the parent font-size when set to 'em'.
    - Icons marked decorative (aria-hidden) are excluded from
      the accessibility tree; informational icons get aria-label.
-->
<template>
  <svg
    :width="dimensions.w"
    :height="dimensions.h"
    :viewBox="viewBox"
    :aria-hidden="decorative ? 'true' : undefined"
    :aria-label="!decorative ? label : undefined"
    :role="!decorative ? 'img' : undefined"
    focusable="false"
    xmlns="http://www.w3.org/2000/svg"
    class="icon"
    :class="`icon--${size}`"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <!-- map -->
    <path v-if="name === 'map-pin'"
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle v-if="name === 'map-pin'" cx="12" cy="9" r="2.5" />

    <!-- search -->
    <circle v-if="name === 'search'" cx="11" cy="11" r="8" />
    <path v-if="name === 'search'" d="m21 21-4.35-4.35" />

    <!-- menu (hamburger) -->
    <path v-if="name === 'menu'" d="M3 12h18M3 6h18M3 18h18" />

    <!-- close (×) -->
    <path v-if="name === 'close'" d="M18 6 6 18M6 6l12 12" />

    <!-- arrow-right -->
    <path v-if="name === 'arrow-right'" d="M5 12h14M12 5l7 7-7 7" />

    <!-- arrow-left -->
    <path v-if="name === 'arrow-left'" d="M19 12H5M12 19l-7-7 7-7" />

    <!-- chevron-down -->
    <path v-if="name === 'chevron-down'" d="m6 9 6 6 6-6" />

    <!-- clock -->
    <circle v-if="name === 'clock'" cx="12" cy="12" r="10" />
    <path v-if="name === 'clock'" d="M12 6v6l4 2" />

    <!-- star -->
    <polygon v-if="name === 'star'"
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

    <!-- sun -->
    <circle v-if="name === 'sun'" cx="12" cy="12" r="5" />
    <path v-if="name === 'sun'"
      d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />

    <!-- waves -->
    <path v-if="name === 'waves'"
      d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />

    <!-- mountain -->
    <path v-if="name === 'mountain'"
      d="m8 3 4 8 5-5 5 15H2L8 3z" />

    <!-- lighthouse / tower -->
    <path v-if="name === 'lighthouse'"
      d="M10 2h4v4l2 14H8L10 6V2zM8 20h8M12 2v4" />
    <path v-if="name === 'lighthouse'" d="M6 8h12" />

    <!-- info -->
    <circle v-if="name === 'info'" cx="12" cy="12" r="10" />
    <path v-if="name === 'info'" d="M12 16v-4M12 8h.01" />

    <!-- phone -->
    <path v-if="name === 'phone'"
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 11.9 19.79 19.79 0 0 1 1.07 3.26 2 2 0 0 1 3.05 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />

    <!-- mail -->
    <path v-if="name === 'mail'"
      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline v-if="name === 'mail'" points="22,6 12,13 2,6" />

    <!-- facebook -->
    <path v-if="name === 'facebook'"
      d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />

    <!-- instagram circle -->
    <rect v-if="name === 'instagram'" x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path v-if="name === 'instagram'" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line v-if="name === 'instagram'" x1="17.5" y1="6.5" x2="17.51" y2="6.5" />

    <!-- home -->
    <path v-if="name === 'home'" d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline v-if="name === 'home'" points="9 22 9 12 15 12 15 22" />
  </svg>
</template>

<script setup lang="ts">
type IconName =
  | 'map-pin' | 'search' | 'menu' | 'close' | 'arrow-right' | 'arrow-left'
  | 'chevron-down' | 'clock' | 'star' | 'sun' | 'waves' | 'mountain'
  | 'lighthouse' | 'info' | 'phone' | 'mail' | 'facebook' | 'instagram' | 'home'

const props = withDefaults(defineProps<{
  name: IconName
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  decorative?: boolean
  label?: string
  viewBox?: string
}>(), {
  size: 'md',
  decorative: true,
  label: '',
  viewBox: '0 0 24 24',
})

const sizeMap = { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 }
const dimensions = computed(() => ({ w: sizeMap[props.size], h: sizeMap[props.size] }))
</script>

<style scoped>
.icon { flex-shrink: 0; }
.icon--xs { width: 0.75rem;  height: 0.75rem; }
.icon--sm { width: 1rem;     height: 1rem;    }
.icon--md { width: 1.25rem;  height: 1.25rem; }
.icon--lg { width: 1.5rem;   height: 1.5rem;  }
.icon--xl { width: 2rem;     height: 2rem;    }
</style>
