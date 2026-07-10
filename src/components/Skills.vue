<script setup>
import { skills, stacks } from '../data/portfolio.js'

function colorFor(tag) {
  const s = stacks.find((s) => s.id === tag)
  return s ? s.color : 'var(--accent)'
}
</script>

<template>
  <section id="skills" class="section">
    <div class="section-head" v-reveal>
      <div>
        <div class="eyebrow">02 · skills</div>
        <h2 class="section-title">Frameworks &amp; toolchain</h2>
      </div>
      <span class="section-index mono">4 frameworks / daily agentic use</span>
    </div>

    <div class="skills-grid">
      <div class="card skill-col" v-reveal="{ delay: 0 }">
        <h3 class="col-title mono">frameworks/</h3>
        <ul class="fw-list">
          <li v-for="f in skills.frameworks" :key="f.name">
            <span class="fw-dot" :style="{ background: colorFor(f.tag) }"></span>{{ f.name }}
          </li>
        </ul>
      </div>

      <div class="card skill-col" v-reveal="{ delay: 100 }">
        <h3 class="col-title mono">core/</h3>
        <div class="tag-cloud">
          <span class="tag" v-for="c in skills.core" :key="c">{{ c }}</span>
        </div>
      </div>

      <div class="card skill-col agentic" v-reveal="{ delay: 200 }">
        <h3 class="col-title mono">
          <span class="claude-dot"></span>agentic-dev/
        </h3>
        <ul class="fw-list">
          <li v-for="a in skills.agentic" :key="a">{{ a }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.skill-col { padding: 24px; }
.skill-col.agentic { border-color: color-mix(in srgb, var(--claude) 35%, var(--border-hair)); }

.col-title {
  font-size: 12.5px;
  color: var(--text-low);
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.claude-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--claude);
}

.fw-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 13px; }
.fw-list li { font-size: 14px; color: var(--text-mid); display: flex; align-items: flex-start; gap: 10px; line-height: 1.5; }
.fw-dot { width: 7px; height: 7px; border-radius: 50%; margin-top: 6px; flex-shrink: 0; }
.agentic .fw-list li::before {
  content: '›';
  color: var(--claude);
  font-family: var(--font-mono);
  flex-shrink: 0;
}

.tag-cloud { display: flex; flex-wrap: wrap; gap: 8px; }

@media (max-width: 860px) {
  .skills-grid { grid-template-columns: 1fr; }
}
</style>
