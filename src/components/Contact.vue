<script setup>
import { profile, contact } from '../data/portfolio.js'
</script>

<template>
  <section id="contact" class="section contact">
    <div class="contact-card card" v-reveal>
      <div class="eyebrow">05 · contact</div>
      <h2 class="contact-title">{{ contact.heading }}</h2>
      <p class="contact-sub">{{ contact.sub }}</p>

      <div class="cta-row">
        <a class="btn btn-primary" :href="`mailto:${profile.email}`">{{ profile.email }} →</a>
        <a class="btn" :href="`tel:${profile.phone}`">{{ profile.phone }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { padding-bottom: 60px; }
.contact-card {
  padding: 56px;
  text-align: left;
  background: var(--panel-900);
}
.contact-title { font-size: 30px; max-width: 480px; }
.contact-sub { margin-top: 16px; max-width: 460px; font-size: 15px; }
.cta-row { display: flex; gap: 12px; margin-top: 32px; flex-wrap: wrap; }

@media (max-width: 640px) {
  .contact-card { padding: 32px 24px; }
}
</style>
