<script setup lang="ts">
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

useSeoMeta({
  title: 'Nos jeux',
  description:
    "Découvrez les jeux de The BlackBow : Fruit Adventure (disponible sur itch.io), un RPG 2D en développement, et un futur TPS/FPS.",
  ogTitle: 'Les jeux de The BlackBow',
  ogDescription: "Fruit Adventure, RPG 2D en développement, et un TPS/FPS à venir.",
  ogUrl: `${siteUrl}/jeux`,
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/jeux` }],
})

useReveal()
</script>

<template>
  <div class="container page">
    <p class="eyebrow">Bibliothèque</p>
    <h1 class="section-title">Nos jeux</h1>
    <p class="page-intro">
      Un jeu publié, un jeu en cours de forge, un autre encore dans l'ombre.
      Voici la trajectoire de The BlackBow.
    </p>

    <div class="games-grid">
      <GameCard
        class="reveal"
        title="Fruit Adventure"
        status="Disponible"
        status-color="neon"
        description="Notre premier jeu publié. Une aventure fruitée et colorée, gratuite et jouable directement sur itch.io. Le point de départ de notre studio."
        :tags="['Aventure', '2D', 'Gratuit', 'itch.io']"
        link="/jeux/fruit-adventure"
        link-label="Voir la fiche du jeu"
      />
      <GameCard
        class="reveal"
        title="Projet RPG 2D"
        status="En développement"
        status-color="amber"
        description="Exploration, combats, quêtes : notre RPG 2D est le projet le plus ambitieux du studio à ce jour. Le développement est documenté en devlogs sur TikTok."
        :tags="['RPG', '2D', 'Pixel art', 'Devlog']"
        :progress="35"
      />
      <GameCard
        class="reveal"
        title="[ CLASSIFIÉ ]"
        status="Prochainement"
        status-color="violet"
        description="Après le RPG viendra un jeu de tir hybride mêlant vue TPS et FPS. Les détails sont encore confidentiels."
        :tags="['TPS', 'FPS', 'Action']"
      />
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 4rem; }
.page-intro { color: var(--muted); max-width: 560px; margin-bottom: 2.5rem; }
.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.4rem;
}
</style>
