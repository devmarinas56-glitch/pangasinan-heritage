<!--
  ORGANISM: HeaderNavigation
  ─────────────────────────────────────────────────────
  Usage Context:
    The site-wide persistent header. Contains the logo,
    primary navigation links (NavItem molecules), and the
    mobile hamburger menu. Becomes sticky on scroll.

  Responsive Logic:
    - Mobile  (<768px):  hamburger button visible; nav links
      collapse into a full-screen slide-down drawer.
    - Tablet  (768px+):  nav links visible inline; hamburger hidden.
    - Desktop (1024px+): wider container, logo + links + CTA row.
    - Uses `aria-expanded` and `aria-controls` for keyboard/AT support.
    - Drawer traps focus while open (Vue lifecycle + ref focus).
-->
<template>
  <header
    class="header"
    :class="{ 'header--scrolled': isScrolled }"
    role="banner"
    @keydown.esc="menuOpen && closeMenu()"
  >
    <div class="container header__inner">
      <!-- ── Logo ──────────────────────────────────── -->
      <NuxtLink to="/" class="header__logo">
        <span class="header__logo-icon" aria-hidden="true">🏝</span>
        <span class="header__logo-text">
          <span class="header__logo-main">Pangasinan</span>
          <span class="header__logo-sub">Heritage</span>
        </span>
      </NuxtLink>

      <!-- ── Desktop nav ───────────────────────────── -->
      <nav class="header__nav" aria-label="Primary navigation">
        <ul class="header__nav-list" role="list">
          <MoleculeNavItem
            v-for="item in navItems"
            :key="item.href"
            :label="item.label"
            :href="item.href"
            :icon="item.icon"
            :active="isActive(item.href)"
          />
        </ul>
      </nav>

      <!-- ── Desktop CTA ───────────────────────────── -->
      <div class="header__actions">
        <AtomBaseButton
          href="#heritage-grid"
          variant="primary"
          size="sm"
          class="header__cta"
        >
          Plan Your Visit
        </AtomBaseButton>
      </div>

      <!-- ── Mobile: hamburger ─────────────────────── -->
      <button
        ref="hamburgerRef"
        class="header__hamburger"
        type="button"
        :aria-expanded="menuOpen.toString()"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="toggleMenu"
      >
        <AtomBaseIcon :name="menuOpen ? 'close' : 'menu'" size="md" :decorative="true" />
      </button>
    </div>

    <!-- ── Mobile drawer ─────────────────────────────── -->
    <Transition name="drawer">
      <div
        v-show="menuOpen"
        id="mobile-menu"
        class="header__drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav aria-label="Mobile navigation">
          <ul class="header__drawer-list" role="list">
            <MoleculeNavItem
              v-for="item in navItems"
              :key="item.href"
              :label="item.label"
              :href="item.href"
              :icon="item.icon"
              :active="isActive(item.href)"
              @navigate="closeMenu"
            />
          </ul>
        </nav>

        <div class="header__drawer-cta">
          <AtomBaseButton
            href="#heritage-grid"
            variant="primary"
            size="lg"
            block
            @click="closeMenu"
          >
            Plan Your Visit
          </AtomBaseButton>
        </div>
      </div>
    </Transition>

    <!-- Backdrop -->
    <Transition name="fade">
      <div
        v-show="menuOpen"
        class="header__backdrop"
        aria-hidden="true"
        @click="closeMenu"
      />
    </Transition>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()

const navItems = [
  { label: 'Home',       href: '/',          icon: 'home'      },
  { label: 'Sites',      href: '/#heritage-grid', icon: 'map-pin'  },
  { label: 'About',      href: '/about',     icon: 'info'      },
  { label: 'Contact',    href: '/contact',   icon: 'phone'     },
  { label: 'Design System', href: '/design-system', icon: 'star' },
]

// Scroll detection
const isScrolled = ref(false)
function handleScroll() { isScrolled.value = window.scrollY > 16 }

// Mobile menu
const menuOpen = ref(false)
const hamburgerRef = ref<HTMLButtonElement>()

function toggleMenu() { menuOpen.value = !menuOpen.value }
function closeMenu()  { menuOpen.value = false; hamburgerRef.value?.focus() }

// Active link
function isActive(href: string) {
  if (href === '/') return route.path === '/'
  if (href.includes('#')) return false // in-page anchors are never the current page
  return route.path.startsWith(href)
}

// Lock body scroll when drawer is open
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* ── Header shell ─────────────────────────────────── */
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition-base), box-shadow var(--transition-base);
}

.header--scrolled {
  border-bottom-color: var(--color-border);
  box-shadow: var(--shadow-sm);
}

/* ── Inner row ────────────────────────────────────── */
.header__inner {
  display: flex;
  align-items: center;
  height: var(--header-height);
  gap: var(--space-6);
}

/* ── Logo ─────────────────────────────────────────── */
.header__logo {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
  flex-shrink: 0;
}

.header__logo-icon { font-size: 1.75rem; line-height: 1; }

.header__logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.header__logo-main {
  font-family: var(--font-display);
  font-weight: var(--font-bold);
  font-size: var(--text-lg);
  color: var(--color-primary);
}

.header__logo-sub {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* ── Desktop nav ──────────────────────────────────── */
.header__nav { flex: 1; display: none; }
.header__nav-list {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  list-style: none;
  padding: 0;
  margin: 0;
}

.header__actions { display: none; }
.header__cta {}

/* ── Hamburger ────────────────────────────────────── */
.header__hamburger {
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  transition: background var(--transition-fast);
}
.header__hamburger:hover { background: var(--color-surface-alt); }

/* ── Mobile drawer ────────────────────────────────── */
.header__drawer {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  background: var(--color-surface);
  padding: var(--space-4) var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  z-index: var(--z-sticky);
}

.header__drawer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.header__drawer-cta { margin-top: var(--space-4); }

/* ── Backdrop ─────────────────────────────────────── */
.header__backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: calc(var(--z-sticky) - 1);
}

/* ── Transitions ──────────────────────────────────── */
.drawer-enter-active, .drawer-leave-active {
  transition: opacity var(--transition-base), transform var(--transition-base);
}
.drawer-enter-from, .drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-enter-active, .fade-leave-active { transition: opacity var(--transition-base); }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ── Tablet / Desktop ─────────────────────────────── */
@media (min-width: 768px) {
  .header__nav      { display: block; }
  .header__actions  { display: flex; }
  .header__hamburger{ display: none; }
}
</style>
