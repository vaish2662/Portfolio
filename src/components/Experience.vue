<script setup>
import { experience, education } from '../data/portfolio.js'
</script>

<template>
  <section id="experience" class="section">
    <div class="section-head" v-reveal>
      <div>
        <div class="eyebrow">04 · experience</div>
        <h2 class="section-title">Where I've worked</h2>
      </div>
    </div>

    <div class="timeline">
      <div class="entry" v-for="(e, i) in experience" :key="i" v-reveal="{ delay: i * 110 }">
        <div class="entry-rail">
          <span class="entry-dot"></span>
          <span class="entry-line" v-if="i < experience.length - 1"></span>
        </div>
        <div class="entry-body">
          <div class="entry-head">
            <h3 class="entry-role">{{ e.role }}</h3>
            <span class="entry-period mono">{{ e.period }}</span>
          </div>
          <div class="entry-company mono">{{ e.company }}</div>
          <ul class="entry-points">
            <li v-for="(pt, j) in e.points" :key="j">{{ pt }}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="education" v-reveal="{ delay: 80 }">
      <h3 class="edu-title mono">education/</h3>
      <div class="edu-row" v-for="(ed, i) in education" :key="i">
        <span class="edu-degree">{{ ed.degree }}</span>
        <span class="edu-school">{{ ed.school }}</span>
        <span class="edu-period mono">{{ ed.period }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline { display: flex; flex-direction: column; }

.education {
  margin-top: 12px;
  padding-top: 32px;
  border-top: 1px solid var(--border-hair);
}
.edu-title { font-size: 12.5px; color: var(--text-low); margin-bottom: 16px; }
.edu-row {
  display: grid;
  grid-template-columns: 1fr 1.4fr auto;
  gap: 16px;
  padding: 10px 0;
  font-size: 14px;
  border-bottom: 1px dashed var(--border-hair);
}
.edu-row:last-child { border-bottom: none; }
.edu-degree { color: var(--text-hi); }
.edu-school { color: var(--text-mid); }
.edu-period { color: var(--text-low); font-size: 12px; text-align: right; }

@media (max-width: 640px) {
  .edu-row { grid-template-columns: 1fr; gap: 4px; }
  .edu-period { text-align: left; }
}

.entry { display: grid; grid-template-columns: 24px 1fr; gap: 24px; }

.entry-rail { display: flex; flex-direction: column; align-items: center; }
.entry-dot {
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-dim);
  margin-top: 6px;
  flex-shrink: 0;
}
.entry-line { flex: 1; width: 1px; background: var(--border-hair); margin: 8px 0; }

.entry-body { padding-bottom: 40px; }
.entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; }
.entry-role { font-size: 17px; }
.entry-period { font-size: 12px; color: var(--text-low); }
.entry-company { font-size: 13px; color: var(--accent); margin-top: 6px; }

.entry-points { margin: 14px 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; }
.entry-points li { font-size: 14px; color: var(--text-mid); line-height: 1.55; }
</style>
