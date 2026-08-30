<script setup>
import { useMouse, useCounter } from './useUtils.js'

// Menggunakan reusable composables
const { x, y } = useMouse()
const { count, inc, dec, reset } = useCounter(10)
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Advanced #1</span>
      <h3>Custom Composables (Logic Extraction)</h3>
    </div>

    <div class="grid">
      <!-- 1. useMouse Composable -->
      <div class="box">
        <h4>1. <code>useMouse()</code> Composable</h4>
        <p class="desc">Melacak koordinat mouse global secara reaktif:</p>
        <div class="coord-box">
          <span>X: <strong>{{ x }}px</strong></span>
          <span>Y: <strong>{{ y }}px</strong></span>
        </div>
      </div>

      <!-- 2. useCounter Composable -->
      <div class="box">
        <h4>2. <code>useCounter(10)</code> Composable</h4>
        <p class="desc">Logika counter yang dapat dipasang di komponen manapun:</p>
        <div class="counter-val">{{ count }}</div>
        <div class="actions">
          <button @click="dec">-</button>
          <button @click="reset">Reset</button>
          <button class="btn-primary" @click="inc">+</button>
        </div>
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
.coord-box {
  display: flex;
  gap: 1.5rem;
  background: #0f172a;
  color: #38bdf8;
  padding: 1rem;
  border-radius: 6px;
  font-family: monospace;
  font-size: 1.1rem;
}
.counter-val {
  font-size: 2rem;
  font-weight: 800;
  color: #42b883;
  text-align: center;
  margin-bottom: 0.75rem;
}
.actions {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
button {
  padding: 0.4rem 0.8rem;
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}
button.btn-primary {
  background: #42b883;
  color: white;
  border-color: #42b883;
}
</style>
