<script setup>
import { ref } from 'vue'
import CustomToggle from './CustomToggle.vue'

const notifications = ref(true)
const darkMode = ref(false)
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Components In-Depth #2</span>
      <h3>Custom Component <code>v-model</code> (<code>defineModel</code>)</h3>
    </div>

    <div class="box">
      <h4>Two-Way Binding pada Komponen Kustom</h4>
      <p class="desc">
        Dengan macro <code>defineModel()</code> di Vue 3.4+, pembuatan input/toggle kustom menjadi sangat bersih tanpa perlu boilerplate prop & emit manual.
      </p>

      <div class="setting-row">
        <span>Notifikasi Email:</span>
        <CustomToggle v-model="notifications" />
        <span class="state-text">State Parent: <code>{{ notifications }}</code></span>
      </div>

      <div class="setting-row">
        <span>Dark Mode:</span>
        <CustomToggle v-model="darkMode" />
        <span class="state-text">State Parent: <code>{{ darkMode }}</code></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.header { margin-bottom: 1.5rem; }
.badge {
  background: #fdf4ff;
  color: #a21caf;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: #0f172a; }
.box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 0.5rem 0; color: #334155; }
.desc { color: #64748b; font-size: 0.9rem; margin-bottom: 1.25rem; }
.setting-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  background: white;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}
.state-text {
  font-size: 0.85rem;
  color: #64748b;
  margin-left: auto;
}
</style>
