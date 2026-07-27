<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <img src="/logo-icon.png" alt="" width="30" height="30" class="footer-logo" />
        <div>
          <p class="footer-name">The BlackBow</p>
          <p class="footer-tag">Studio de jeu vidéo indépendant — Cotonou, Bénin 🇧🇯</p>
        </div>
      </div>
      <nav class="footer-links" aria-label="Liens du pied de page">
        <a href="https://faadil1999.itch.io/fruitadventure" target="_blank" rel="noopener">itch.io ↗</a>
        <a href="https://www.tiktok.com/@REMPLACE_TON_PSEUDO" target="_blank" rel="noopener">TikTok ↗</a>
        <NuxtLink to="/jeux">Nos jeux</NuxtLink>
        <NuxtLink to="/a-propos">Le studio</NuxtLink>
      </nav>
      <p class="footer-legal">
        © {{ new Date().getFullYear() }} The BlackBow — <span class="mono">PRESS START</span>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--line);
  background: var(--bg-raised);
  margin-top: 6rem;
  position: relative;
  z-index: 1;
}
.footer-inner {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: center;
  justify-content: space-between;
  padding-top: 2.5rem;
  padding-bottom: 2.5rem;
}
.footer-brand { display: flex; gap: 0.8rem; align-items: center; }
.footer-logo { display: block; filter: drop-shadow(0 0 8px var(--neon-soft)); }
.footer-name { font-family: var(--font-display); font-weight: 700; }
.footer-tag { font-size: 0.85rem; color: var(--muted); }
.footer-links { display: flex; gap: 1.4rem; flex-wrap: wrap; }
.footer-links a { color: var(--text); text-decoration: none; font-size: 0.9rem; }
.footer-links a:hover { color: var(--neon); }
.footer-legal { font-size: 0.8rem; color: var(--muted); }
.mono { font-family: var(--font-mono); color: var(--neon); animation: blink 1.4s steps(1) infinite; }
</style>
