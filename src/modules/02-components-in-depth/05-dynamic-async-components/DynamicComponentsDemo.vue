<script setup>
import { ref, shallowRef } from 'vue'

// Komponen tab sederhana (inline)
const TabArticle = {
  template: `
    <div style="padding: 1rem; background: white; border-radius: 6px;">
      <h5>📰 Artikel Terbaru</h5>
      <p>Vue 3.5 dirilis dengan performa reaktivitas 56% lebih cepat dan konsumsi memori lebih hemat.</p>
    </div>
  `
}

const TabFeedback = {
  setup() {
    const text = ref('')
    return { text }
  },
  template: `
    <div style="padding: 1rem; background: white; border-radius: 6px;">
      <h5>💬 Form Feedback (Ketik sesuatu)</h5>
      <input v-model="text" placeholder="Tulis masukan Anda..." style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 4px; box-sizing: border-box;" />
      <p style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">Coba pindah tab lalu kembali ke sini, teks ini tetap tersimpan berkat <strong>&lt;KeepAlive&gt;</strong>!</p>
    </div>
  `
}

const tabs = {
  Article: TabArticle,
  Feedback: TabFeedback
}

const currentTab = ref('Article')
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Components In-Depth #5</span>
      <h3>Dynamic Components & <code>&lt;KeepAlive&gt;</code></h3>
    </div>

    <div class="box">
      <h4>Peralihan Komponen Dinamis</h4>
      <p class="desc">
        Menggunakan tag <code>&lt;component :is="..."&gt;</code> di dalam pembungkus <code>&lt;KeepAlive&gt;</code> untuk mempertahankan input state form.
      </p>

      <div class="tab-buttons">
        <button 
          v-for="(_, name) in tabs" 
          :key="name" 
          :class="{ active: currentTab === name }"
          @click="currentTab = name"
        >
          Tab {{ name }}
        </button>
      </div>

      <div class="tab-content">
        <KeepAlive>
          <component :is="tabs[currentTab]" />
        </KeepAlive>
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
.desc { color: #64748b; font-size: 0.9rem; margin-bottom: 1rem; }
.tab-buttons {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.tab-buttons button {
  padding: 0.5rem 1rem;
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 6px;
  cursor: pointer;
}
.tab-buttons button.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}
</style>
