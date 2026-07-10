<script setup>
import { projects, stacks } from '../data/portfolio.js'

function colorFor(tag) {
  const s = stacks.find((s) => s.id === tag)
  return s ? s.color : 'var(--accent)'
}
</script>

<template>
  <section id="projects" class="section">
    <div class="section-head" v-reveal>
      <div>
        <div class="eyebrow">03 · projects</div>
        <h2 class="section-title">Selected work</h2>
      </div>
      <span class="section-index mono">{{ projects.length }} shown</span>
    </div>

    <div class="proj-grid">
      <a
        v-for="(p, i) in projects"
        :key="p.id"
        class="proj-card card"
        :href="p.link"
        :style="{ '--c': colorFor(p.stack) }"
        v-reveal="{ delay: (i % 2) * 90 }"
      >
        <div class="proj-top">
          <span class="proj-stack mono">{{ p.stack }}</span>
          <span class="proj-year mono">{{ p.year }}</span>
        </div>
        <h3 class="proj-name">{{ p.name }}</h3>
        <p class="proj-summary">{{ p.summary }}</p>
        <div class="proj-tags">
          <span class="tag" v-for="t in p.tags" :key="t">{{ t }}</span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.proj-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.proj-card {
  display: block;
  padding: 24px;
  border-top: 2px solid var(--c);
}
.proj-card:hover { transform: translateY(-2px); border-color: var(--border-hair); border-top-color: var(--c); }

.proj-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 14px;
}
.proj-stack { font-size: 11.5px; color: var(--c); text-transform: uppercase; letter-spacing: 0.04em; }
.proj-year { font-size: 11.5px; color: var(--text-low); }

.proj-name { font-size: 18px; margin-bottom: 10px; }
.proj-summary { font-size: 14px; margin-bottom: 18px; }

.proj-tags { display: flex; flex-wrap: wrap; gap: 7px; }

@media (max-width: 760px) {
  .proj-grid { grid-template-columns: 1fr; }
}
</style>
