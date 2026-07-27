// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  // ⚠️ Remplace par ton vrai nom de domaine une fois acheté
  runtimeConfig: {
    public: {
      siteUrl: 'https://theblackbow.studio',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: (title) =>
        title ? `${title} — The BlackBow` : 'The BlackBow — Studio de jeu vidéo au Bénin',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#050805' },
        { name: 'author', content: 'The BlackBow' },
        // Open Graph par défaut (surchargé par page via useSeoMeta)
        { property: 'og:site_name', content: 'The BlackBow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'fr_FR' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/logo-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Space+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
    },
  },

  // Pré-rendu de toutes les pages = SEO + performance maximales
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },
})
