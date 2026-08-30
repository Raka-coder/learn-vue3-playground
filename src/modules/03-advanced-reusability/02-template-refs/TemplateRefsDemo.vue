<script setup>
import { ref, onMounted } from 'vue'

const searchInput = ref(null)
const logMessage = ref('')

function focusSearch() {
  if (searchInput.value) {
    searchInput.value.focus()
    searchInput.value.select()
    logMessage.value = 'Input berhasil difokuskan via searchInput.value.focus()!'
  }
}

onMounted(() => {
  // Input otomatis terfokus saat halaman dimuat
  focusSearch()
})
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Advanced #2</span>
      <h3>Template Refs (Direct DOM Access)</h3>
    </div>

    <div class="box">
      <h4>Manipulasi DOM secara Deklaratif</h4>
      <p class="desc">
        Menghubungkan variabel <code>const searchInput = ref(null)</code> dengan elemen <code>&lt;input ref="searchInput"&gt;</code>.
      </p>

      <div class="search-group">
        <input 
          ref="searchInput" 
          value="Teks otomatis terfokus & terseleksi" 
          class="custom-input"
        />
        <button class="btn-primary" @click="focusSearch">Fokuskan Input</button>
      </div>

      <p v-if="logMessage" class="feedback">{{ logMessage }}</p>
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
.box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 0.5rem 0; color: #334155; }
.desc { color: #64748b; font-size: 0.85rem; margin-bottom: 1rem; }
.search-group {
  display: flex;
  gap: 0.5rem;
  max-width: 460px;
}
.custom-input {
  flex: 1;
  padding: 0.5rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
button.btn-primary {
  background: #42b883;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}
.feedback {
  margin-top: 0.75rem;
  font-size: 0.85rem;
  color: #059669;
  font-weight: 500;
}
</style>
