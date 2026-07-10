<script setup>
import { about } from '../data/portfolio.js'
</script>

<template>
  <section id="about" class="section about">
    <div class="section-head" v-reveal>
      <div>
        <div class="eyebrow">01 · about</div>
        <h2 class="section-title">How I work</h2>
      </div>
    </div>

    <div class="about-grid">
      <div class="about-copy">
        <p v-for="(p, i) in about.paragraphs" :key="i" v-reveal="{ delay: i * 90 }">{{ p }}</p>
      </div>
      <div class="stat-grid">
        <div class="stat card" v-for="(s, i) in about.stats" :key="i" v-reveal="{ delay: 120 + i * 80 }">
          <div class="stat-value mono">{{ s.value }}</div>
          <div class="stat-label">{{ s.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 56px;
}
.about-copy { display: flex; flex-direction: column; gap: 18px; max-width: 560px; }

.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  align-content: start;
}
.stat {
  padding: 20px;
}
.stat-value { font-size: 26px; color: var(--accent); }
.stat-label { font-size: 12.5px; color: var(--text-low); margin-top: 6px; }

@media (max-width: 800px) {
  .about-grid { grid-template-columns: 1fr; gap: 32px; }
}
</style>
