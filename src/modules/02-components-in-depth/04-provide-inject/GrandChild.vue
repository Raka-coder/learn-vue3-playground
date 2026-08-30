<script setup>
import { inject } from 'vue'

// Mengambil data yang di-provide oleh kakek/leluhur tanpa lewat props
const themeConfig = inject('themeConfig')
const toggleTheme = inject('toggleTheme')
</script>

<template>
  <div class="grandchild" :style="{ backgroundColor: themeConfig.mode === 'dark' ? '#0f172a' : '#ffffff', color: themeConfig.mode === 'dark' ? '#f8fafc' : '#1e293b' }">
    <h5>👶 Komponen Cucu (Deeply Nested)</h5>
    <p>Membaca theme langsung via <code>inject()</code>: <strong>{{ themeConfig.mode.toUpperCase() }}</strong></p>
    <button @click="toggleTheme">Ganti Tema dari Sini</button>
  </div>
</template>

<style scoped>
.grandchild {
  padding: 1rem;
  border-radius: 6px;
  border: 1px dashed #cbd5e1;
  margin-top: 0.75rem;
}
h5 { margin: 0 0 0.5rem 0; }
button {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  border: 1px solid #94a3b8;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-weight: 600;
}
</style>
