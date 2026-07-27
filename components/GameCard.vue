<script setup lang="ts">
defineProps<{
  title: string
  status: string
  statusColor?: 'neon' | 'violet' | 'amber'
  description: string
  tags: string[]
  link?: string
  linkLabel?: string
  progress?: number
}>()
</script>

<template>
  <article class="hud-panel game-card">
    <div class="game-head">
      <h3 class="game-title">{{ title }}</h3>
      <span class="game-status" :data-color="statusColor || 'neon'">{{ status }}</span>
    </div>
    <p class="game-desc">{{ description }}</p>
    <ul class="game-tags">
      <li v-for="tag in tags" :key="tag">{{ tag }}</li>
    </ul>
    <div v-if="progress !== undefined" class="game-progress">
      <div class="progress-meta">
        <span>Progression</span>
        <span class="mono">{{ progress }}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" :style="{ width: progress + '%' }" />
      </div>
    </div>
    <a v-if="link" :href="link" class="btn game-cta" :target="link.startsWith('http') ? '_blank' : undefined" rel="noopener">
      {{ linkLabel || 'Découvrir' }}
    </a>
  </article>
</template>

<style scoped>
.game-card { display: flex; flex-direction: column; gap: 1rem; height: 100%; }
.game-head { display: flex; justify-content: space-between; align-items: start; gap: 1rem; }
.game-title { font-size: 1.35rem; text-transform: uppercase; }
.game-status {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  padding: 0.25rem 0.6rem;
  white-space: nowrap;
  border: 1px solid;
}
.game-status[data-color='neon'] { color: var(--neon); border-color: var(--neon); background: #39ff1412; }
.game-status[data-color='violet'] { color: var(--violet); border-color: var(--violet); background: #b84dff12; }
.game-status[data-color='amber'] { color: var(--amber); border-color: var(--amber); background: #ffc94d12; }
.game-desc { color: var(--muted); flex-grow: 1; }
.game-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; }
.game-tags li {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text);
  border: 1px solid var(--line);
  padding: 0.2rem 0.55rem;
}
.progress-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--muted);
  margin-bottom: 0.35rem;
}
.mono { font-family: var(--font-mono); color: var(--neon); }
.game-cta { align-self: flex-start; }
</style>
