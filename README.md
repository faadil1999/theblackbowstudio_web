# The BlackBow — Site officiel du studio 🏹

Site vitrine du studio de jeu vidéo **The BlackBow** (Bénin), construit avec **Nuxt 3**.
Thème : noir profond + vert fluo, ambiance HUD gaming, animations légères.

## 🚀 Lancer le projet

```bash
npm install
npm run dev        # → http://localhost:3000
```

## 📦 Mettre en production

Le site est pré-rendu en statique (idéal pour le SEO et l'hébergement gratuit) :

```bash
npm run generate   # génère le site statique dans .output/public
```

Tu peux ensuite déployer gratuitement sur **Netlify**, **Vercel** ou **Cloudflare Pages**
(ils détectent Nuxt automatiquement).

## ✏️ À personnaliser avant la mise en ligne

1. **Ton pseudo TikTok** — remplace `REMPLACE_TON_PSEUDO` dans :
   - `components/SiteHeader.vue`
   - `components/SiteFooter.vue`
   - `pages/index.vue`
   - `pages/jeux/fruit-adventure.vue`

   Astuce : cherche-remplace global → `REMPLACE_TON_PSEUDO`

2. **Ton nom de domaine** — remplace `https://theblackbow.studio` dans :
   - `nuxt.config.ts` (runtimeConfig.public.siteUrl)
   - `public/robots.txt`
   - `public/sitemap.xml`

3. **Email de contact** — dans `pages/index.vue` (`mailto:contact@theblackbow.studio`)

4. **Image Open Graph** — déjà générée à partir de ton logo
   (`public/og-image.png`, 1200×630 px) : c'est l'aperçu affiché quand le site
   est partagé sur les réseaux sociaux.

5. **La ville** — le footer indique "Cotonou" : change-la si le studio est ailleurs.

6. **Progression du RPG** — la barre de progression (35 %) est dans
   `pages/index.vue` et `pages/jeux/index.vue` (prop `:progress`).

## 🔍 SEO inclus

- Balises `title` + `meta description` uniques par page (`useSeoMeta`)
- Open Graph + Twitter Cards (aperçus réseaux sociaux)
- URL canoniques par page
- Données structurées **Schema.org** (Organization + VideoGame) → éligible aux
  résultats enrichis Google
- `sitemap.xml` + `robots.txt`
- Site pré-rendu en HTML statique (`nuxt generate`) → indexation parfaite
- `lang="fr"` + hiérarchie de titres propre (h1 unique par page)

Après la mise en ligne : ajoute ton site à la
[Google Search Console](https://search.google.com/search-console) et soumets le sitemap.

## 🗂 Structure

```
pages/
  index.vue               → Accueil (hero animé, studio, jeux, devlog, contact)
  jeux/index.vue          → Liste des jeux
  jeux/fruit-adventure.vue→ Fiche SEO dédiée à Fruit Adventure
  a-propos.vue            → Le studio (timeline façon quêtes)
components/
  SiteHeader.vue / SiteFooter.vue
  GameCard.vue            → Carte de jeu réutilisable
composables/
  useReveal.ts            → Animations d'apparition au scroll
assets/css/main.css       → Thème complet (couleurs, animations, HUD)
public/
  logo-full.png           → Logo complet (hero)
  logo-icon.png           → Emblème seul (header, footer)
  favicon.png / og-image.png
```
