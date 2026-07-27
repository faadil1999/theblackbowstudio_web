<script setup lang="ts">
import { ref, onMounted } from 'vue'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

// ---------- SEO ----------
useSeoMeta({
  title: 'The BlackBow — Studio de jeu vidéo indépendant au Bénin',
  description:
    "The BlackBow est un studio de jeu vidéo indépendant basé au Bénin. Créateur de Fruit Adventure, actuellement en développement d'un RPG 2D. Suivez nos devlogs sur TikTok.",
  ogTitle: 'The BlackBow — Studio de jeu vidéo indépendant au Bénin',
  ogDescription:
    "Studio de jeu vidéo indépendant béninois. Créateur de Fruit Adventure. Un RPG 2D est en développement.",
  ogUrl: siteUrl,
  ogImage: `${siteUrl}/og-image.png`,
  twitterTitle: 'The BlackBow — Studio de jeu vidéo au Bénin',
  twitterDescription: "Studio indé béninois, créateur de Fruit Adventure. RPG 2D en développement.",
})

useHead({
  link: [{ rel: 'canonical', href: siteUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'The BlackBow',
        url: siteUrl,
        logo: `${siteUrl}/logo-icon.png`,
        description: 'Studio de jeu vidéo indépendant basé au Bénin.',
        foundingLocation: { '@type': 'Country', name: 'Bénin' },
        sameAs: [
          'https://faadil1999.itch.io/fruitadventure',
          'https://www.tiktok.com/@REMPLACE_TON_PSEUDO',
        ],
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VideoGame',
        name: 'Fruit Adventure',
        url: 'https://faadil1999.itch.io/fruitadventure',
        author: { '@type': 'Organization', name: 'The BlackBow' },
        gamePlatform: 'PC',
        applicationCategory: 'Game',
      }),
    },
  ],
})

// ---------- Effet machine à écrire du hero ----------
const typed = ref('')
const bootLines = [
  '> INITIALISATION DU STUDIO...',
  '> LOCALISATION : BÉNIN 🇧🇯',
  '> MISSION : CRÉER DES MONDES',
  '> STATUT : EN DÉVELOPPEMENT_',
]
const currentLines = ref<string[]>([])

onMounted(() => {
  let lineIdx = 0
  let charIdx = 0
  const tick = () => {
    if (lineIdx >= bootLines.length) return
    const line = bootLines[lineIdx]
    typed.value = line.slice(0, charIdx + 1)
    charIdx++
    if (charIdx >= line.length) {
      currentLines.value.push(line)
      typed.value = ''
      lineIdx++
      charIdx = 0
      setTimeout(tick, 350)
    } else {
      setTimeout(tick, 28)
    }
  }
  tick()
})

useReveal()
</script>

<template>
  <div>
    <!-- ============ HERO ============ -->
    <section class="hero container">
      <div class="hero-content">
        <p class="eyebrow">Studio de jeu vidéo indépendant</p>
        <h1 class="hero-title">
          <span class="hero-the">THE</span>
          <span class="hero-black">BLACK</span><span class="hero-bow">BOW</span>
        </h1>
        <div class="terminal" aria-hidden="true">
          <p v-for="line in currentLines" :key="line" class="terminal-line">{{ line }}</p>
          <p v-if="typed" class="terminal-line">{{ typed }}<span class="cursor-blink">█</span></p>
        </div>
        <p class="hero-sub">
          Depuis le Bénin, nous forgeons des jeux avec la précision d'une flèche :
          plateformes, RPG, et bientôt bien plus.
        </p>
        <div class="hero-actions">
          <a href="https://faadil1999.itch.io/fruitadventure" class="btn" target="_blank" rel="noopener">
            ▶ Jouer à Fruit Adventure
          </a>
          <NuxtLink to="/jeux" class="btn btn--ghost">Voir nos jeux</NuxtLink>
        </div>
      </div>
      <div class="hero-visual">
        <img
          src="/logo-full.png"
          alt="Logo The BlackBow Game Studio : un B noir traversé par un arc et une flèche vert fluo"
          class="hero-logo"
          width="900"
          height="1030"
        />
        <div class="arrow-trail" aria-hidden="true"><span class="arrow-fly">➤</span></div>
      </div>
    </section>

    <!-- ============ LE STUDIO ============ -->
    <section class="container section reveal">
      <p class="eyebrow">Player One : le studio</p>
      <h2 class="section-title">Un studio, un arc, une trajectoire</h2>
      <div class="studio-grid">
        <div class="hud-panel">
          <h3>🎯 Basé au Bénin</h3>
          <p>
            The BlackBow fait partie de la nouvelle génération de studios africains.
            Nous prouvons qu'on peut créer des jeux de qualité depuis Cotonou.
          </p>
        </div>
        <div class="hud-panel">
          <h3>🕹️ Indépendant</h3>
          <p>
            Chaque jeu est conçu, codé et animé en interne. Liberté créative totale,
            du premier pixel à la dernière ligne de code.
          </p>
        </div>
        <div class="hud-panel">
          <h3>📹 En public</h3>
          <p>
            On développe devant vous : nos devlogs TikTok montrent les coulisses,
            les bugs, les victoires. Sans filtre.
          </p>
        </div>
      </div>
    </section>

    <!-- ============ LES JEUX ============ -->
    <section class="container section reveal">
      <p class="eyebrow">Select your game</p>
      <h2 class="section-title">Nos jeux</h2>
      <div class="games-grid">
        <GameCard
          title="Fruit Adventure"
          status="Disponible"
          status-color="neon"
          description="Notre premier jeu publié ! Un jeu d'aventure fruité et coloré, jouable dès maintenant gratuitement sur itch.io."
          :tags="['Aventure', 'itch.io', '2D']"
          link="https://faadil1999.itch.io/fruitadventure"
          link-label="▶ Jouer sur itch.io"
        />
        <GameCard
          title="Projet RPG 2D"
          status="En développement"
          status-color="amber"
          description="Notre prochain titre : un RPG en 2D avec exploration, combats et une histoire qui vous tiendra en haleine. Suivez sa création en devlog."
          :tags="['RPG', '2D', 'Devlog TikTok']"
          :progress="35"
        />
        <GameCard
          title="[ CLASSIFIÉ ]"
          status="Prochainement"
          status-color="violet"
          description="Un jeu de tir hybride TPS / FPS. C'est tout ce qu'on peut dire pour l'instant. Restez à l'affût…"
          :tags="['TPS', 'FPS', '???']"
        />
      </div>
    </section>

    <!-- ============ DEVLOG ============ -->
    <section class="container section reveal">
      <div class="hud-panel devlog-panel">
        <div>
          <p class="eyebrow">Devlogs</p>
          <h2 class="section-title">Le développement en direct</h2>
          <p class="devlog-text">
            Chaque étape du RPG 2D est documentée sur TikTok : gameplay, pixel art,
            code, ratés et réussites. Abonnez-vous pour ne rien manquer.
          </p>
        </div>
        <a
          href="https://www.tiktok.com/@REMPLACE_TON_PSEUDO"
          class="btn"
          target="_blank"
          rel="noopener"
        >📱 Suivre sur TikTok</a>
      </div>
    </section>

    <!-- ============ CONTACT ============ -->
    <section class="container section reveal contact">
      <p class="eyebrow">Coop mode</p>
      <h2 class="section-title">Envie de collaborer ?</h2>
      <p class="contact-text">
        Presse, partenariats, testeurs ou simplement un mot d'encouragement —
        la porte du studio est ouverte.
      </p>
      <a href="mailto:contact@theblackbow.studio" class="btn">✉ Nous écrire</a>
    </section>
  </div>
</template>

<style scoped>
/* ---------- Hero ---------- */
.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 3rem;
  align-items: center;
  min-height: 62vh;
  padding-top: 2.5rem;
  padding-bottom: 3rem;
}
.hero-title {
  font-size: clamp(2.3rem, 8vw, 5.5rem);
  text-transform: uppercase;
  letter-spacing: 0.01em;
  display: flex;
  flex-wrap: wrap;
  column-gap: 1.2rem;
  animation: flicker 6s infinite;
}
.hero-the { color: var(--muted); font-weight: 500; }
.hero-black { color: var(--text); }
.hero-bow { color: var(--neon); animation: pulse-glow 3s ease-in-out infinite; }

.terminal {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--neon);
  background: #03120399;
  border: 1px solid var(--line);
  border-left: 3px solid var(--neon);
  padding: 1rem 1.2rem;
  margin: 1.5rem 0;
  max-width: 480px;
  min-height: 120px;
}
.terminal-line { line-height: 1.8; }

.hero-sub { color: var(--muted); max-width: 520px; margin-bottom: 2rem; font-size: 1.05rem; }
.hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }

.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}
.hero-logo {
  width: 100%;
  max-width: 320px;
  height: auto;
  filter: drop-shadow(0 0 40px #39ff1426);
  animation: logo-float 5s ease-in-out infinite alternate;
}
@keyframes logo-float {
  from { transform: translateY(0); filter: drop-shadow(0 0 30px #39ff1420); }
  to { transform: translateY(-14px); filter: drop-shadow(0 0 55px #39ff1440); }
}
.arrow-trail {
  position: absolute;
  bottom: 8%;
  left: 0;
  right: 0;
  overflow: hidden;
  height: 30px;
}
.arrow-fly {
  display: inline-block;
  color: var(--neon);
  font-size: 1.4rem;
  text-shadow: 0 0 14px var(--neon);
  animation: arrow-fly 3.5s cubic-bezier(0.6, 0, 0.9, 1) infinite;
  animation-delay: 1.2s;
}

/* ---------- Sections ---------- */
.section { padding-top: 5rem; }

.studio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.4rem;
  margin-top: 1.5rem;
}
.studio-grid h3 { font-size: 1.1rem; margin-bottom: 0.6rem; }
.studio-grid p { color: var(--muted); font-size: 0.95rem; }

.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.4rem;
  margin-top: 1.5rem;
}

.devlog-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  border-left: 3px solid var(--violet);
}
.devlog-text { color: var(--muted); max-width: 560px; }

.contact { text-align: center; padding-bottom: 2rem; }
.contact .eyebrow { display: block; }
.contact-text { color: var(--muted); max-width: 520px; margin: 0 auto 2rem; }

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
    gap: 1.5rem;
    text-align: left;
    padding-top: 1.5rem;
  }
  .hero-visual { order: -1; }
  .hero-logo { max-width: 170px; }
  .terminal { min-height: 0; font-size: 0.78rem; }
  .section { padding-top: 3.5rem; }
}
@media (max-width: 480px) {
  .hero-actions .btn { width: 100%; justify-content: center; }
  .hero-logo { max-width: 140px; }
}
</style>
