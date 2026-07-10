<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile } from '../data/portfolio.js'

const tabs = [
  { id: 'hero', label: 'about.vue' },
  { id: 'skills', label: 'skills.ts' },
  { id: 'projects', label: 'projects.tsx' },
  { id: 'experience', label: 'experience.ng' },
  { id: 'contact', label: 'contact.md' }
]

const active = ref('hero')
const scrolled = ref(false)

function go(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

let observer
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) active.value = e.target.id
      })
    },
    { rootMargin: '-40% 0px -50% 0px' }
  )
  tabs.forEach((t) => {
    const el = document.getElementById(t.id)
    if (el) observer.observe(el)
  })
  const onScroll = () => { scrolled.value = window.scrollY > 8 }
  window.addEventListener('scroll', onScroll)
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <header class="tabbar-wrap" :class="{ scrolled }">
    <nav class="tabbar mono">
      <div class="brand" @click="go('hero')">
        <span class="prompt">&gt;_</span>{{ profile.name.split(' ')[0].toLowerCase() }}
      </div>
      <div class="tabs">
        <button
          v-for="t in tabs"
          :key="t.id"
          class="tab"
          :class="{ active: active === t.id }"
          @click="go(t.id)"
        >
          {{ t.label }}
        </button>
      </div>
      <a class="status" :href="`mailto:${profile.email}`">
        <span class="dot"></span>{{ profile.availability }}
      </a>
    </nav>
  </header>
</template>

<style scoped>
.tabbar-wrap {
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(10px);
  background: rgba(11, 13, 16, 0.72);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease;
}
.tabbar-wrap.scrolled { border-color: var(--border-hair); }

.tabbar {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
  height: 52px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.brand {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-hi);
  cursor: pointer;
  white-space: nowrap;
}
.prompt { color: var(--accent); margin-right: 6px; }

.tabs {
  display: flex;
  align-items: center;
  overflow-x: auto;
  gap: 2px;
  scrollbar-width: none;
  flex: 1;
}
.tabs::-webkit-scrollbar { display: none; }

.tab {
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--text-low);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  padding: 16px 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease, border-color 0.15s ease;
}
.tab:hover { color: var(--text-mid); }
.tab.active { color: var(--text-hi); border-color: var(--accent); }

.status {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: var(--text-mid);
  white-space: nowrap;
  padding: 6px 10px;
  border: 1px solid var(--border-hair-2);
  border-radius: 999px;
}
.dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 3px rgba(74,222,128,0.15);
}

@media (max-width: 640px) {
  .brand { display: none; }
  .status span:not(.dot) { display: none; }
}
</style>
