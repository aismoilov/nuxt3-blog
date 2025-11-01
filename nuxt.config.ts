export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  components: false,
  devtools: { enabled: true },
  css: ['@/assets/css/main.scss'],
  app: {
    head: {
      title: 'Nuxt Blog',
      titleTemplate: '%s — QTIM',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'A Nuxt 3 + TypeScript blog demo' },
        { property: 'og:title', content: 'QTIM — Nuxt Blog' },
        { property: 'og:description', content: 'A Nuxt 3 + TypeScript blog demo' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: '/og-default.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@yourhandle' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      apiBaseURL: process.env.API_BASE_URL || 'https://6082e3545dbd2c001757abf5.mockapi.io/'
    }
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/assets/css/_variables.scss";`
        }
      }
    }
  }
})
