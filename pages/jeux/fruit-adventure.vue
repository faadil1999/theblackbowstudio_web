<script setup lang="ts">
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const pageUrl = `${siteUrl}/jeux/fruit-adventure`

useSeoMeta({
  title: 'Fruit Adventure — jeu gratuit sur itch.io',
  description:
    "Fruit Adventure est le premier jeu du studio béninois The BlackBow : une aventure 2D fruitée et colorée, jouable gratuitement sur itch.io.",
  ogTitle: 'Fruit Adventure — un jeu The BlackBow',
  ogDescription: "Aventure 2D fruitée et colorée. Jouable gratuitement sur itch.io.",
  ogUrl: pageUrl,
  ogType: 'website',
})

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VideoGame',
        name: 'Fruit Adventure',
        url: 'https://faadil1999.itch.io/fruitadventure',
        description: 'Aventure 2D fruitée et colorée du studio The BlackBow.',
        author: { '@type': 'Organization', name: 'The BlackBow', url: siteUrl },
        gamePlatform: 'PC',
        applicationCategory: 'Game',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      }),
    },
  ],
})

useReveal()
</script>

<template>
  <div class="container page">
    <NuxtLink to="/jeux" class="back-link">← Tous les jeux</NuxtLink>

    <div class="game-hero reveal">
      <p class="eyebrow">Jeu nº 001 — Disponible</p>
      <h1 class="game-title">Fruit Adventure</h1>
      <p class="game-lead">
        Le tout premier jeu de The BlackBow : une aventure 2D fruitée, colorée
        et pleine d'énergie. C'est ici que tout a commencé.
      </p>
      <div class="game-actions">
        <a href="https://faadil1999.itch.io/fruitadventure" class="btn" target="_blank" rel="noopener">
          ▶ Jouer gratuitement sur itch.io
        </a>
      </div>
    </div>

    <div class="game-details">
      <div class="hud-panel reveal">
        <h2>Fiche technique</h2>
        <dl class="specs">
          <div><dt>Genre</dt><dd>Aventure / Plateforme 2D</dd></div>
          <div><dt>Plateforme</dt><dd>PC (navigateur / téléchargement)</dd></div>
          <div><dt>Prix</dt><dd>Gratuit</dd></div>
          <div><dt>Studio</dt><dd>The BlackBow — Bénin 🇧🇯</dd></div>
        </dl>
      </div>
      <div class="hud-panel reveal">
        <h2>La suite ?</h2>
        <p class="next-text">
          Fruit Adventure n'était que la première flèche. Notre RPG 2D est
          actuellement en développement — suivez sa création en devlog sur TikTok.
        </p>
        <a
          href="https://www.tiktok.com/@REMPLACE_TON_PSEUDO"
          class="btn btn--ghost"
          target="_blank"
          rel="noopener"
        >📱 Voir les devlogs</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 3rem; }
.back-link {
  color: var(--muted);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 0.85rem;
}
.back-link:hover { color: var(--neon); }
.game-hero { padding: 3rem 0; }
.game-title {
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  text-transform: uppercase;
  color: var(--neon);
  text-shadow: 0 0 30px var(--neon-soft);
  margin: 0.4rem 0 1rem;
}
.game-lead { color: var(--muted); max-width: 560px; font-size: 1.1rem; margin-bottom: 2rem; }
.game-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.4rem;
}
.game-details h2 { font-size: 1.2rem; text-transform: uppercase; margin-bottom: 1rem; }
.specs div {
  display: flex;
  justify-content: space-between;
  padding: 0.6rem 0;
  border-bottom: 1px dashed var(--line);
}
.specs dt { color: var(--muted); font-size: 0.9rem; }
.specs dd { font-family: var(--font-mono); font-size: 0.9rem; }
.next-text { color: var(--muted); margin-bottom: 1.4rem; }
@media (max-width: 800px) {
  .game-details { grid-template-columns: 1fr; }
}
</style>
