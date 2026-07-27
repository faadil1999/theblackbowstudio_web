<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" @click="open = false">
        <img src="/logo-icon.png" alt="" width="36" height="36" class="brand-logo" />
        <span class="brand-name">The<strong>BlackBow</strong></span>
      </NuxtLink>

      <button
        class="nav-toggle"
        :aria-expanded="open"
        aria-label="Ouvrir le menu"
        @click="open = !open"
      >
        <span /><span /><span />
      </button>

      <nav class="nav" :class="{ 'is-open': open }" aria-label="Navigation principale">
        <NuxtLink to="/" @click="open = false">Accueil</NuxtLink>
        <NuxtLink to="/jeux" @click="open = false">Nos jeux</NuxtLink>
        <NuxtLink to="/a-propos" @click="open = false">Le studio</NuxtLink>
        <a
          href="https://www.tiktok.com/@REMPLACE_TON_PSEUDO"
          target="_blank"
          rel="noopener"
          class="nav-devlog"
          @click="open = false"
        >Devlogs ↗</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #050805e6;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.8rem;
  padding-bottom: 0.8rem;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: var(--text);
}
.brand-name {
  font-family: var(--font-display);
  font-size: 1.15rem;
  letter-spacing: 0.04em;
}
.brand-name strong { color: var(--neon); font-weight: 700; }
.brand-logo {
  display: block;
  filter: drop-shadow(0 0 8px var(--neon-soft));
  transition: filter 0.2s;
}
.brand:hover .brand-logo { filter: drop-shadow(0 0 14px var(--neon)); }

.nav { display: flex; gap: 1.8rem; align-items: center; }
.nav a {
  color: var(--text);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: color 0.2s, text-shadow 0.2s;
}
.nav a:hover,
.nav a.router-link-active {
  color: var(--neon);
  text-shadow: 0 0 12px var(--neon-soft);
}
.nav-devlog {
  font-family: var(--font-mono);
  font-size: 0.85rem !important;
  border: 1px solid var(--violet);
  padding: 0.35rem 0.8rem;
  color: var(--violet) !important;
}
.nav-devlog:hover { background: #b84dff1a; text-shadow: 0 0 12px #b84dff66 !important; }

.nav-toggle { display: none; }

@media (max-width: 720px) {
  .nav-toggle {
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: 1px solid var(--line);
    padding: 10px;
    cursor: pointer;
  }
  .nav-toggle span { width: 20px; height: 2px; background: var(--neon); }
  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--bg-raised);
    border-bottom: 1px solid var(--line);
    padding: 1.2rem;
    display: none;
  }
  .nav.is-open { display: flex; }
}
</style>
