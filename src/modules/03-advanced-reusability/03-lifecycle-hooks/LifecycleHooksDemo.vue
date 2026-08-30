<script setup>
import { ref, onMounted, onUnmounted, onUpdated } from 'vue'

const uptime = ref(0)
const updateCount = ref(0)
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    uptime.value++
  }, 1000)
})

onUpdated(() => {
  updateCount.value++
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Advanced #3</span>
      <h3>Lifecycle Hooks (<code>onMounted</code>, <code>onUpdated</code>, <code>onUnmounted</code>)</h3>
    </div>

    <div class="grid">
      <div class="box">
        <h4>1. <code>onMounted</code> & <code>onUnmounted</code></h4>
        <p class="desc">Timer otomatis dimulai saat mount dan dibersihkan saat unmount:</p>
        <div class="timer-display">⏱️ {{ uptime }}s</div>
      </div>

      <div class="box">
        <h4>2. <code>onUpdated</code></h4>
        <p class="desc">Melacak berapa kali DOM komponen ini telah diperbarui:</p>
        <div class="counter-badge">Re-render DOM: {{ updateCount }}x</div>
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
  background: #fef3c7;
  color: #b45309;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: #0f172a; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 0.5rem 0; color: #334155; }
.desc { color: #64748b; font-size: 0.85rem; margin-bottom: 1rem; }
.timer-display {
  font-size: 2rem;
  font-weight: 800;
  color: #0369a1;
  text-align: center;
}
.counter-badge {
  text-align: center;
  font-weight: bold;
  color: #4338ca;
  background: #e0e7ff;
  padding: 0.75rem;
  border-radius: 6px;
}
</style>
