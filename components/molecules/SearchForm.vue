<!--
  MOLECULE: SearchForm
  ─────────────────────────────────────────────────────
  Usage Context:
    Lets visitors filter heritage sites by name or keyword.
    Used in the page hero and in the Heritage Grid section
    header. Combines a text input atom with the BaseButton
    and BaseIcon atoms.

  Responsive Logic:
    - Mobile: input and button stack vertically (block-level).
    - Tablet+: side-by-side (row) layout.
    - Input grows to fill available space via flex-grow.
    - Touch targets meet WCAG 2.5.5 (min 44px height).
-->
<template>
  <form
    role="search"
    class="search-form"
    :class="{ 'search-form--compact': compact }"
    @submit.prevent="onSubmit"
    :aria-label="ariaLabel"
  >
    <div class="search-form__field">
      <!-- Search icon inside input -->
      <span class="search-form__icon" aria-hidden="true">
        <AtomBaseIcon name="search" size="sm" :decorative="true" />
      </span>

      <label :for="inputId" class="visually-hidden">{{ placeholder }}</label>
      <input
        :id="inputId"
        v-model="query"
        type="search"
        class="search-form__input"
        :placeholder="placeholder"
        autocomplete="off"
        spellcheck="false"
        @input="onInput"
      />

      <!-- Clear button (visible only when query exists) -->
      <button
        v-if="query"
        type="button"
        class="search-form__clear"
        aria-label="Clear search"
        @click="clearQuery"
      >
        <AtomBaseIcon name="close" size="sm" :decorative="true" />
      </button>
    </div>

    <AtomBaseButton
      type="submit"
      variant="primary"
      :size="compact ? 'sm' : 'md'"
      class="search-form__btn"
      :aria-label="`Search for ${query || 'heritage sites'}`"
    >
      {{ compact ? '' : 'Search' }}
      <template v-if="compact" #icon-left>
        <AtomBaseIcon name="search" size="sm" :decorative="true" />
      </template>
    </AtomBaseButton>
  </form>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  placeholder?: string
  compact?: boolean
  ariaLabel?: string
}>(), {
  placeholder: 'Search heritage sites…',
  compact: false,
  ariaLabel: 'Search heritage sites',
})

const emit = defineEmits<{
  (e: 'search', query: string): void
  (e: 'input', query: string): void
}>()

const query = ref('')
const inputId = useId ? useId() : 'search-input'

function onSubmit() { emit('search', query.value.trim()) }
function onInput()  { emit('input',  query.value) }
function clearQuery() { query.value = ''; emit('search', '') }
</script>

<style scoped>
.search-form {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
  align-items: stretch;
}

/* ── Input group ──────────────────────────────────── */
.search-form__field {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.search-form__icon {
  position: absolute;
  left: var(--space-3);
  color: var(--color-text-muted);
  pointer-events: none;
  display: flex;
}

.search-form__input {
  width: 100%;
  height: 2.75rem;
  padding: var(--space-2) var(--space-4) var(--space-2) calc(var(--space-3) + 1.5rem);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--color-text-primary);
  background: var(--color-surface);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
  /* Remove native X button in webkit */
  -webkit-appearance: none;
  appearance: none;
}

.search-form__input::placeholder { color: var(--color-text-muted); }

.search-form__input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(13, 110, 94, 0.2);
}

/* native search cancel */
.search-form__input::-webkit-search-cancel-button { display: none; }

.search-form__clear {
  position: absolute;
  right: var(--space-3);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-muted);
  display: flex;
  padding: var(--space-1);
  border-radius: var(--radius-full);
  transition: color var(--transition-fast), background var(--transition-fast);
}
.search-form__clear:hover {
  color: var(--color-text-primary);
  background: var(--color-surface-alt);
}

/* ── Compact variant ──────────────────────────────── */
.search-form--compact .search-form__input { height: 2.25rem; font-size: var(--text-sm); }
.search-form--compact .search-form__btn   { padding-inline: var(--space-3); min-height: 2.25rem; }

/* ── Responsive ───────────────────────────────────── */
@media (max-width: 480px) {
  .search-form { flex-direction: column; }
  .search-form__btn { width: 100%; }
}
</style>
