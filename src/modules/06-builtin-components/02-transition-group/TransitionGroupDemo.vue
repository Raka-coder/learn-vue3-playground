<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Badge from 'primevue/badge'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const items = ref([
  { id: 1, text: 'Pelajari Transition Element' },
  { id: 2, text: 'Implementasikan TransitionGroup List' },
  { id: 3, text: 'Kuasai Teleport Portal Modal' },
  { id: 4, text: 'Optimasi Cache dengan KeepAlive' }
])

let nextId = 5

function addItem() {
  const titles = [
    'Deploy Aplikasi ke Vercel',
    'Konfigurasi Pinia Store',
    'Integrasikan Vue Router',
    'Optimasi Bundle Suspense'
  ]
  const randomTitle = titles[Math.floor(Math.random() * titles.length)]
  const randomIndex = Math.floor(Math.random() * items.value.length)
  items.value.splice(randomIndex, 0, { id: nextId++, text: randomTitle })
}

function removeItem(id) {
  items.value = items.value.filter(item => item.id !== id)
}

function shuffleItems() {
  items.value = [...items.value].sort(() => Math.random() - 0.5)
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Built-in Components #2</span>
      <h3><code>&lt;TransitionGroup&gt;</code> (List Animations & FLIP Reordering)</h3>
    </div>

    <div class="box">
      <h4>Animasi List Otomatis dengan Smooth Move</h4>
      <p class="desc">
        Vue menangani animasi insert, delete, dan pergeseran posisi (FLIP animation) via class <code>.list-move</code>.
      </p>

      <div class="actions-bar">
        <Button label="Sisipkan Item Acak" severity="success" size="small" @click="addItem">
          <template #icon><LucideIcon name="Plus" size="14" /></template>
        </Button>
        <Button label="Acak Posisi (Shuffle)" severity="secondary" size="small" :outlined="true" @click="shuffleItems">
          <template #icon><LucideIcon name="Shuffle" size="14" /></template>
        </Button>
        <div class="count-badge">
          Total Item: <Badge :value="items.length" severity="info" />
        </div>
      </div>

      <!-- Transition Group List -->
      <TransitionGroup name="list" tag="ul" class="animated-list">
        <li v-for="item in items" :key="item.id" class="list-item">
          <span class="item-text">{{ item.text }}</span>
          <Button 
            text 
            rounded 
            severity="danger" 
            size="small" 
            @click="removeItem(item.id)" 
          >
            <template #icon><LucideIcon name="X" size="14" /></template>
          </Button>
        </li>
      </TransitionGroup>

      <p v-if="items.length === 0" class="empty-text">Semua item telah dihapus. Klik "+ Sisipkan Item" di atas.</p>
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
  background: #0ea5e9;
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: var(--text-main); }
.box {
  background: var(--bg-box);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 0.5rem 0; color: var(--text-main); }
.desc { color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.25rem; }
.actions-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
}
.count-badge {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-left: auto;
}
.animated-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  position: relative;
}
.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: var(--shadow-sm);
  transition: all 0.35s ease;
}
.item-text { font-size: 0.88rem; font-weight: 500; }
.empty-text {
  text-align: center;
  color: var(--text-muted);
  padding: 1.5rem;
  font-style: italic;
}

/* TransitionGroup CSS Rules */
.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
/* FLIP movement class */
.list-move {
  transition: transform 0.4s ease;
}
.list-leave-active {
  position: absolute;
  width: 100%;
}
</style>
