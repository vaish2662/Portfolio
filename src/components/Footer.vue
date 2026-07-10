<script setup>
import { profile } from '../data/portfolio.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer mono">
    <div class="footer-inner">
      <span>© {{ year }} {{ profile.name }}</span>
      <span class="built-with">built with Vue · deployed on Render</span>
    </div>
  </footer>
</template>

<style scoped>
.footer { border-top: 1px solid var(--border-hair); padding: 24px 0 40px; }
.footer-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-low);
  flex-wrap: wrap;
  gap: 8px;
}
</style>
