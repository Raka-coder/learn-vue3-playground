<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'

// 1. Computed: List Filter & Total
const searchQuery = ref('')
const products = ref([
  { id: 1, name: 'MacBook Pro M3', price: 25000000 },
  { id: 2, name: 'iPhone 16 Pro', price: 18000000 },
  { id: 3, name: 'AirPods Pro', price: 3500000 },
  { id: 4, name: 'iPad Air M2', price: 11000000 }
])

const filteredProducts = computed(() => {
  return products.value.filter(p => 
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// 2. watch vs watchEffect
const countA = ref(0)
const countB = ref(0)
const watchLog = ref([])

watch(countA, (newVal, oldVal) => {
  watchLog.value.unshift(`[watch countA]: ${oldVal} ➔ ${newVal}`)
})

watchEffect(() => {
  if (countA.value > 0 || countB.value > 0) {
    watchLog.value.unshift(`[watchEffect]: Total gabungan = ${countA.value + countB.value}`)
  }
})
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Essentials #3</span>
      <h3>Computed Properties, <code>watch</code> & <code>watchEffect</code></h3>
    </div>

    <div class="grid">
      <!-- 1. Computed Filter -->
      <div class="box">
        <h4>1. <code>computed()</code>: Filter Real-time</h4>
        <InputText 
          v-model="searchQuery" 
          placeholder="Cari produk apple..." 
          class="w-full mb-3"
        />
        <ul class="prod-list">
          <li v-for="item in filteredProducts" :key="item.id">
            <span>{{ item.name }}</span>
            <strong>Rp {{ item.price.toLocaleString('id-ID') }}</strong>
          </li>
          <li v-if="filteredProducts.length === 0" class="no-data">Produk tidak ditemukan</li>
        </ul>
      </div>

      <!-- 2. Watch & WatchEffect -->
      <div class="box">
        <h4>2. <code>watch</code> vs <code>watchEffect</code></h4>
        <div class="btn-row">
          <Button :label="'Count A: ' + countA" severity="secondary" size="small" @click="countA++" />
          <Button :label="'Count B: ' + countB" severity="secondary" size="small" @click="countB++" />
        </div>
        <div class="log-box">
          <p class="log-title">Activity Log:</p>
          <div v-for="(log, idx) in watchLog.slice(0, 5)" :key="idx" class="log-item">
            {{ log }}
          </div>
          <p v-if="watchLog.length === 0" class="no-data">Klik tombol untuk melihat log reaksi</p>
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
.w-full { width: 100% !important; }
.mb-3 { margin-bottom: 0.75rem; }
.prod-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.prod-list li {
  display: flex;
  justify-content: space-between;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.9rem;
}
.btn-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.btn-row :deep(.p-button) {
  flex: 1;
}
.log-box {
  background: var(--code-bg);
  color: var(--code-text);
  padding: 0.75rem;
  border-radius: 6px;
  font-family: monospace;
  font-size: 0.8rem;
  min-height: 110px;
}
.log-title { margin: 0 0 0.5rem 0; color: var(--text-muted); }
.log-item { margin-bottom: 0.25rem; color: #4ade80; }
.no-data { color: var(--text-muted); text-align: center; }
</style>
