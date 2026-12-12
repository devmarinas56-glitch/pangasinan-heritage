<template>
  <!-- Skip navigation link (WCAG 2.4.1) -->
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <OrganismHeaderNavigation />

  <main id="main-content" tabindex="-1">
    <NuxtPage />
  </main>

  <!-- Footer -->
  <footer class="site-footer" role="contentinfo">
    <div class="container site-footer__inner">
      <!-- Brand -->
      <div class="site-footer__brand">
        <span class="site-footer__logo-icon" aria-hidden="true">🏝</span>
        <div>
          <AtomBaseTypography as="p" variant="h4" color="on-dark">Pangasinan Heritage</AtomBaseTypography>
          <AtomBaseTypography as="p" variant="body-sm" color="on-dark">
            Promoting cultural awareness and sustainable tourism in Pangasinan Province.
          </AtomBaseTypography>
        </div>
      </div>

      <!-- Quick links -->
      <nav class="site-footer__nav" aria-label="Footer navigation">
        <AtomBaseTypography as="h3" variant="label" color="on-dark" class="site-footer__nav-heading">
          Quick Links
        </AtomBaseTypography>
        <ul role="list" class="site-footer__nav-list">
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/#heritage-grid">Heritage Sites</NuxtLink></li>
          <li><NuxtLink to="/about">About Us</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact</NuxtLink></li>
          <li><NuxtLink to="/design-system">Design System</NuxtLink></li>
        </ul>
      </nav>

      <!-- Contact -->
      <div class="site-footer__contact">
        <AtomBaseTypography as="h3" variant="label" color="on-dark" class="site-footer__nav-heading">
          Contact
        </AtomBaseTypography>
        <address class="site-footer__address">
          <p>
            <AtomBaseIcon name="map-pin" size="sm" :decorative="true" />
            Capitol Building, Lingayen, Pangasinan
          </p>
          <p>
            <AtomBaseIcon name="phone" size="sm" :decorative="true" />
            <a href="tel:+6375555-0000">(075) 555-0000</a>
          </p>
          <p>
            <AtomBaseIcon name="mail" size="sm" :decorative="true" />
            <a href="mailto:tourism@pangasinan.gov.ph">tourism@pangasinan.gov.ph</a>
          </p>
        </address>

        <!-- Social -->
        <div class="site-footer__social" role="list" aria-label="Social media links">
          <a href="#" class="site-footer__social-link" aria-label="Follow us on Facebook" role="listitem">
            <AtomBaseIcon name="facebook" size="md" :decorative="true" />
          </a>
          <a href="#" class="site-footer__social-link" aria-label="Follow us on Instagram" role="listitem">
            <AtomBaseIcon name="instagram" size="md" :decorative="true" />
          </a>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="site-footer__bottom">
      <div class="container">
        <AtomBaseTypography as="p" variant="caption" color="on-dark">
          © {{ new Date().getFullYear() }} Pangasinan Provincial Tourism Office. All rights reserved.
        </AtomBaseTypography>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Favicon path must include the base URL when served from a GitHub Pages sub-folder
const asset = useAsset()
useHead({ link: [{ rel: 'icon', type: 'image/x-icon', href: asset('/favicon.ico') }] })
</script>
<style>
/* Footer styles (global because footer is in app.vue) */
.site-footer {
  background: var(--color-text-primary);
  color: var(--color-text-on-dark);
  padding-top: var(--space-12);
}

.site-footer__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  padding-bottom: var(--space-10);
}

@media (min-width: 640px) {
  .site-footer__inner { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 1024px) {
  .site-footer__inner { grid-template-columns: 2fr 1fr 1.5fr; }
}

.site-footer__brand {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
}
.site-footer__logo-icon { font-size: 2.5rem; }

.site-footer__nav-heading {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin-bottom: var(--space-3);
  display: block;
}

.site-footer__nav-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.site-footer__nav-list a {
  color: rgba(255,255,255,0.75);
  text-decoration: none;
  font-size: var(--text-sm);
  transition: color var(--transition-fast);
}
.site-footer__nav-list a:hover { color: var(--color-text-on-dark); }

.site-footer__address {
  font-style: normal;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: rgba(255,255,255,0.75);
}
.site-footer__address p {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  max-width: 100%;
}
.site-footer__address a {
  color: rgba(255,255,255,0.75);
  text-decoration: underline;
}
.site-footer__address a:hover { color: white; }

.site-footer__social {
  display: flex;
  gap: var(--space-3);
  margin-top: var(--space-4);
}
.site-footer__social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-full);
  background: rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.75);
  text-decoration: none;
  transition: background var(--transition-fast), color var(--transition-fast);
}
.site-footer__social-link:hover {
  background: var(--color-primary);
  color: white;
}

.site-footer__bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-block: var(--space-4);
  color: var(--color-text-muted);
}
</style>
