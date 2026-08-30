<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const message = ref('Belajar Vue 3 itu Menyenangkan!')
const rawHtml = ref('<span style="color: #ef4444; font-weight: bold;">Teks HTML tebal & berwarna merah via v-html</span>')
const imageSrc = ref('https://vuejs.org/images/logo.png')
const linkUrl = ref('https://vuejs.org')
const count = ref(5)
const isAwesome = ref(true)
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Essentials #2</span>
      <h3>Template Syntax & Dynamic Bindings</h3>
    </div>

    <div class="grid">
      <!-- 1. Text & Expressions -->
      <div class="box">
        <h4>1. Interpolation & JS Expressions</h4>
        <p>Teks Asli: <strong>{{ message }}</strong></p>
        <p>Huruf Kapital: <strong>{{ message.toUpperCase() }}</strong></p>
        <p>Kalkulasi JS: 5 + 10 = <strong>{{ 5 + 10 }}</strong></p>
        <p>
          Ternary Operator: 
          <Tag :value="isAwesome ? 'Vue Sangat Keren! 🔥' : 'Biasa Saja'" :severity="isAwesome ? 'success' : 'secondary'" />
        </p>
        <div class="mt-3">
          <Button 
            label="Toggle Status Keren" 
            size="small" 
            :outlined="true" 
            severity="info" 
            @click="isAwesome = !isAwesome" 
          >
            <template #icon><LucideIcon name="RefreshCw" size="14" /></template>
          </Button>
        </div>
      </div>

      <!-- 2. Raw HTML & Attribute Binding -->
      <div class="box">
        <h4>2. Raw HTML & Atribut Dinamis (<code>:attr</code>)</h4>
        <p>Render v-html:</p>
        <div v-html="rawHtml" class="html-container"></div>

        <p class="mt-3">Binding <code>:src</code> & <code>:href</code>:</p>
        <div class="media-preview">
          <img :src="imageSrc" alt="Vue Logo" width="36" height="36" />
          <a :href="linkUrl" target="_blank" rel="noreferrer" class="vue-link">Kunjungi Website Resmi Vue.js ↗</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}
.header { margin-bottom: 1.5rem; }
.badge {
  background: #e0f2fe;
  color: #0369a1;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: var(--text-main); }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.box {
  background: var(--bg-box);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 1rem 0; color: var(--text-main); }
.html-container {
  background: var(--bg-card);
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px dashed var(--border-color);
}
.media-preview {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--bg-card);
  padding: 0.75rem;
  border-radius: 6px;
  border: 1px solid var(--border-color);
}
.vue-link {
  color: var(--accent-color);
  font-weight: 600;
  text-decoration: none;
}
.vue-link:hover { text-decoration: underline; }
.mt-3 { margin-top: 0.75rem; }
</style>
