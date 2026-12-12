// Nuxt 3 config: static generation (JAMstack), atomic component prefixes, global design tokens.
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: true,
  css: ['~/assets/css/tokens.css', '~/assets/css/global.css'],
  // Components get a level prefix: components/atoms/BaseButton.vue -> <AtomBaseButton />
  components: [
    { path: '~/components/atoms', prefix: 'Atom' },
    { path: '~/components/molecules', prefix: 'Molecule' },
    { path: '~/components/organisms', prefix: 'Organism' }
  ],
  nitro: { prerender: { routes: ['/', '/about', '/contact', '/design-system'] } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Discover the Hundred Islands, Bolinao Lighthouse and Balungao Hot Spring in Pangasinan.' }
      ]
    }
  }
})
