<script setup>
import { reactive, provide } from 'vue'
import MiddleChild from './MiddleChild.vue'

const themeConfig = reactive({
  mode: 'light' // 'light' atau 'dark'
})

function toggleTheme() {
  themeConfig.mode = themeConfig.mode === 'light' ? 'dark' : 'light'
}

// Menyediakan state dan fungsi ke seluruh pohon komponen anak di bawahnya
provide('themeConfig', themeConfig)
provide('toggleTheme', toggleTheme)
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Components In-Depth #4</span>
      <h3>Dependency Injection: <code>provide()</code> & <code>inject()</code></h3>
    </div>

    <div class="box">
      <h4>Mencegah Prop Drilling</h4>
      <p class="desc">
        Komponen Kakek me-<code>provide()</code> konfigurasi tema. Komponen Cucu yang berada di dalam dapat langsung meng-<code>inject()</code> tanpa melalui perantara Komponen Anak Tengah.
      </p>

      <MiddleChild />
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
.desc { color: #64748b; font-size: 0.9rem; margin-bottom: 1rem; }
</style>
