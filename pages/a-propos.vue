<script setup lang="ts">
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

useSeoMeta({
  title: 'Le studio',
  description:
    "The BlackBow est un studio de jeu vidéo indépendant fondé au Bénin. Découvrez notre histoire, notre vision et notre façon de créer des jeux.",
  ogTitle: 'The BlackBow — le studio',
  ogDescription: "Studio de jeu vidéo indépendant fondé au Bénin.",
  ogUrl: `${siteUrl}/a-propos`,
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/a-propos` }],
})

useReveal()
</script>

<template>
  <div class="container page">
    <p class="eyebrow">Lore du studio</p>
    <h1 class="section-title">The BlackBow</h1>

    <div class="about-grid">
      <div class="about-story reveal">
        <p>
          <strong>The BlackBow</strong> est un studio de jeu vidéo indépendant basé au
          <strong>Bénin</strong>. Comme un archer, nous croyons qu'un bon jeu demande
          trois choses : une cible claire, de la patience, et un tir précis.
        </p>
        <p>
          Notre première flèche s'appelle <strong>Fruit Adventure</strong>, publiée sur
          itch.io. Aujourd'hui, nous bandons l'arc sur un projet plus ambitieux :
          un <strong>RPG en 2D</strong>, dont chaque étape de développement est
          partagée en devlog sur TikTok.
        </p>
        <p>
          Et après ? Un jeu de tir hybride <strong>TPS / FPS</strong> est déjà dans
          le carquois.
        </p>
      </div>

      <div class="about-timeline reveal">
        <h2 class="timeline-title">Quêtes accomplies &amp; à venir</h2>
        <ol class="timeline">
          <li class="done">
            <span class="quest-status">✓ TERMINÉ</span>
            <span class="quest-name">Fonder le studio au Bénin</span>
          </li>
          <li class="done">
            <span class="quest-status">✓ TERMINÉ</span>
            <span class="quest-name">Publier Fruit Adventure sur itch.io</span>
          </li>
          <li class="active">
            <span class="quest-status">▶ EN COURS</span>
            <span class="quest-name">Développer le RPG 2D</span>
          </li>
          <li>
            <span class="quest-status">🔒 VERROUILLÉ</span>
            <span class="quest-name">Créer le jeu TPS / FPS</span>
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 4rem; }
.about-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3rem;
  margin-top: 1.5rem;
}
.about-story p { margin-bottom: 1.2rem; color: var(--muted); font-size: 1.05rem; }
.about-story strong { color: var(--text); }

.timeline-title { font-size: 1.1rem; text-transform: uppercase; margin-bottom: 1.2rem; }
.timeline { list-style: none; }
.timeline li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 1rem 1.2rem;
  border-left: 2px solid var(--line);
  margin-bottom: 0.6rem;
  background: var(--bg-panel);
}
.timeline li.done { border-left-color: var(--neon); }
.timeline li.active {
  border-left-color: var(--amber);
  box-shadow: inset 0 0 30px #ffc94d0a;
}
.quest-status {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  color: var(--muted);
}
.done .quest-status { color: var(--neon); }
.active .quest-status { color: var(--amber); }
.quest-name { font-family: var(--font-display); font-weight: 600; }

@media (max-width: 800px) {
  .about-grid { grid-template-columns: 1fr; }
}
</style>
