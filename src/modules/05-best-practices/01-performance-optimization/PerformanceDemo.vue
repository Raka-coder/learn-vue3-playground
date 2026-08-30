<script setup>
import { ref, shallowRef } from 'vue'

const count = ref(0)
const selectedId = ref(1)

const list = ref([
  { id: 1, name: 'Item Alpha' },
  { id: 2, name: 'Item Beta' },
  { id: 3, name: 'Item Gamma' }
])

// shallowRef untuk dataset besar
const bigData = shallowRef({ timestamp: Date.now(), totalRecords: 10000 })

function updateBigData() {
  // Wajib ganti seluruh objek `.value` agar shallowRef mendeteksi
  bigData.value = {
    timestamp: Date.now(),
    totalRecords: bigData.value.totalRecords + 1000
  }
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Best Practices #1</span>
      <h3>Performance: <code>shallowRef</code>, <code>v-once</code> & <code>v-memo</code></h3>
    </div>

    <div class="grid">
      <!-- 1. v-once & v-memo -->
      <div class="box">
        <h4>1. <code>v-once</code> & <code>v-memo</code></h4>
        <p>Counter saat ini: <strong>{{ count }}</strong></p>
        <button class="btn-primary" @click="count++">+ Tambah Counter</button>

        <p style="margin-top: 1rem;" v-once class="static-box">
          🔒 <strong>v-once:</strong> Nilai ini terkunci pada render awal: <code>{{ count }}</code>
        </p>

        <!-- v-memo optimization -->
        <p>Pilih Item (<code>v-memo</code> hanya re-render item yang terpilih):</p>
        <div class="memo-list">
          <div 
            v-for="item in list" 
            :key="item.id"
            v-memo="[item.id === selectedId]"
            class="memo-item"
            :class="{ active: item.id === selectedId }"
            @click="selectedId = item.id"
          >
            <span>{{ item.name }}</span>
            <span v-if="item.id === selectedId">✅ Terpilih</span>
          </div>
        </div>
      </div>

      <!-- 2. shallowRef -->
      <div class="box">
        <h4>2. <code>shallowRef()</code> untuk Data Besar</h4>
        <p class="desc">Menghindari overhead rekursif deep reactivity pada ribuan records.</p>
        <div class="data-preview">
          <p>Total Records: <strong>{{ bigData.totalRecords.toLocaleString('id-ID') }}</strong></p>
          <p>Timestamp: <code>{{ bigData.timestamp }}</code></p>
        </div>
        <button @click="updateBigData">Update Shallow Object</button>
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
  background: #fef2f2;
  color: #b91c1c;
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
.desc { font-size: 0.85rem; color: #64748b; margin-bottom: 0.75rem; }
.static-box {
  background: #f1f5f9;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 0.85rem;
}
.memo-list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-top: 0.5rem;
}
.memo-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  background: white;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  cursor: pointer;
}
.memo-item.active {
  border-color: #42b883;
  background: #ecfdf5;
  color: #065f46;
  font-weight: 600;
}
.data-preview {
  background: #0f172a;
  color: #38bdf8;
  padding: 0.75rem;
  border-radius: 6px;
  font-family: monospace;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}
.data-preview p { margin: 0.25rem 0; }
button {
  padding: 0.4rem 0.8rem;
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 6px;
  cursor: pointer;
}
button.btn-primary {
  background: #42b883;
  color: white;
  border-color: #42b883;
  font-weight: 600;
}
</style>
