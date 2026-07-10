<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile, stacks } from '../data/portfolio.js'

const commands = [
  '> claude code generate:component --framework=vue --name=DashboardCard',
  '> claude code refactor:migrate --from=angularjs --to=angular',
  '> claude code review --diff=HEAD~1 --strict',
  '> claude code test:write --coverage=branches',
  '> nuxt generate --preset=render'
]

const commandIndex = ref(0)
const typed = ref('')
let charTimer, holdTimer

function typeCommand() {
  const full = commands[commandIndex.value]
  let i = 0
  typed.value = ''
  clearInterval(charTimer)
  charTimer = setInterval(() => {
    i++
    typed.value = full.slice(0, i)
    if (i >= full.length) {
      clearInterval(charTimer)
      holdTimer = setTimeout(() => {
        commandIndex.value = (commandIndex.value + 1) % commands.length
        typeCommand()
      }, 1600)
    }
  }, 28)
}

onMounted(typeCommand)
onUnmounted(() => { clearInterval(charTimer); clearTimeout(holdTimer) })
</script>

<template>
  <section id="hero" class="hero">
    <div class="eyebrow mount-in" style="--mount-delay: 0ms">{{ profile.location }} · frontend developer</div>

    <h1 class="headline mount-in" style="--mount-delay: 90ms">
      {{ profile.name }} builds<br />
      <span class="accent-text">production UI</span> across frameworks.
    </h1>

    <p class="lede mount-in" style="--mount-delay: 180ms">{{ profile.tagline }}</p>

    <div class="terminal card mount-in" style="--mount-delay: 270ms">
      <div class="terminal-bar">
        <span class="tdot" style="background:#ff5f57"></span>
        <span class="tdot" style="background:#febc2e"></span>
        <span class="tdot" style="background:#28c840"></span>
        <span class="tterm-title mono">agent — zsh</span>
      </div>
      <div class="terminal-body mono">
        <span class="tprompt">{{ typed }}</span><span class="cursor">▌</span>
      </div>
    </div>

    <div class="stack-row mount-in" style="--mount-delay: 360ms">
      <span v-for="s in stacks" :key="s.id" class="stack-chip mono" :style="{ '--c': s.color }">
        <span class="chip-dot"></span>{{ s.label }}
      </span>
    </div>

    <div class="cta-row mount-in" style="--mount-delay: 440ms">
      <a class="btn btn-primary" :href="`mailto:${profile.email}`">Get in touch →</a>
      <a class="btn" :href="profile.resumeUrl" target="_blank" rel="noopener">Download résumé</a>
    </div>
  </section>
</template>

<style scoped>
.hero { padding: 88px 0 96px; }

.headline {
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.12;
  max-width: 780px;
}
.accent-text { color: var(--accent); }

.lede {
  max-width: 560px;
  margin-top: 20px;
  font-size: 16px;
}

.terminal {
  margin-top: 40px;
  max-width: 640px;
  overflow: hidden;
}
.terminal-bar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border-hair);
  background: var(--panel-800);
}
.tdot { width: 10px; height: 10px; border-radius: 50%; opacity: 0.85; }
.tterm-title { margin-left: 8px; font-size: 11.5px; color: var(--text-low); }
.terminal-body {
  padding: 18px 16px;
  font-size: 13px;
  color: var(--text-mid);
  min-height: 22px;
}
.tprompt { color: var(--ok); }
.cursor { color: var(--accent); animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }

.stack-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 32px;
}
.stack-chip {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  padding: 7px 12px;
  border: 1px solid var(--border-hair-2);
  border-radius: 999px;
  color: var(--text-mid);
}
.chip-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--c);
}

.cta-row {
  display: flex;
  gap: 12px;
  margin-top: 36px;
  flex-wrap: wrap;
}
</style>
