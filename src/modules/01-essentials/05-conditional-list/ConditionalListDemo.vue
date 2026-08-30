<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Select from 'primevue/select'
import ToggleSwitch from 'primevue/toggleswitch'
import Tag from 'primevue/tag'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const currentTab = ref('dashboard')
const isOnline = ref(true)

const tabOptions = [
  { label: '📊 Dashboard', value: 'dashboard' },
  { label: '👤 Profile', value: 'profile' },
  { label: '⚙️ Settings', value: 'settings' }
]

const frameworkList = ref([
  { id: 1, name: 'Vue.js', stars: '208k', category: 'Frontend' },
  { id: 2, name: 'Nuxt', stars: '54k', category: 'Fullstack' },
  { id: 3, name: 'Vite', stars: '68k', category: 'Build Tool' },
  { id: 4, name: 'Pinia', stars: '12k', category: 'State Management' }
])

function removeItem(id) {
  frameworkList.value = frameworkList.value.filter(f => f.id !== id)
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Essentials #5</span>
      <h3>Conditional (<code>v-if/v-show</code>) & List (<code>v-for</code>)</h3>
    </div>

    <div class="grid">
      <!-- 1. Conditionals -->
      <div class="box">
        <h4>1. Conditional Rendering (PrimeVue Select & ToggleSwitch)</h4>
        
        <div class="tab-controls mb-3">
          <Select 
            v-model="currentTab" 
            :options="tabOptions" 
            optionLabel="label" 
            optionValue="value" 
            placeholder="Pilih Tab" 
            class="w-full"
          />
        </div>

        <div class="tab-body">
          <div v-if="currentTab === 'dashboard'">📊 Konten Dashboard: Ringkasan Analitik Sistem</div>
          <div v-else-if="currentTab === 'profile'">👤 Konten Profil: Pengaturan Akun & Biodata Pengembang</div>
          <div v-else>⚙️ Konten Pengaturan: Preferensi Sistem & Notifikasi</div>
        </div>

        <div class="online-section mt-3">
          <div class="toggle-row">
            <ToggleSwitch v-model="isOnline" />
            <span>Status Koneksi Pengguna</span>
          </div>
          <p v-show="isOnline" class="status-online">🟢 Pengguna sedang online (v-show)</p>
          <p v-show="!isOnline" class="status-offline">⚪ Pengguna sedang offline (v-show)</p>
        </div>
      </div>

      <!-- 2. v-for List -->
      <div class="box">
        <h4>2. List Rendering dengan <code>:key</code> & PrimeVue Tag</h4>
        <ul class="item-list">
          <li v-for="item in frameworkList" :key="item.id">
            <div class="item-info">
              <strong>{{ item.name }}</strong>
              <Tag :value="item.category" severity="info" size="small" />
              <Tag :value="'⭐ ' + item.stars" severity="warn" size="small" />
            </div>
            <Button 
              text 
              rounded 
              severity="danger" 
              size="small"
              raised
              @click="removeItem(item.id)" 
            >
              <template #icon><LucideIcon name="Trash2" size="14" /></template>
            </Button>
          </li>
          <li v-if="frameworkList.length === 0" class="empty">Semua item telah dihapus.</li>
        </ul>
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
.mt-3 { margin-top: 0.75rem; }
.tab-body {
  padding: 1rem;
  background: var(--bg-card);
  border-radius: 6px;
  border: 1px solid var(--border-color);
  min-height: 50px;
  font-size: 0.9rem;
}
.toggle-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
}
.status-online { color: #16a34a; font-weight: 600; margin: 0.25rem 0 0 0; font-size: 0.85rem; }
.status-offline { color: var(--text-muted); font-weight: 600; margin: 0.25rem 0 0 0; font-size: 0.85rem; }

.item-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.item-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  margin-bottom: 0.5rem;
}
.item-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.empty {
  text-align: center;
  color: var(--text-muted);
  padding: 1rem;
}
</style>
