<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const showModal = ref(false)
const showToast = ref(false)
const toastMessage = ref('Notifikasi berhasil diteleportasikan ke pojok body!')

function triggerToast() {
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2500)
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Built-in Components #4</span>
      <h3><code>&lt;Teleport&gt;</code> & PrimeVue Dialog (Overlay)</h3>
    </div>

    <div class="box overflow-parent">
      <h4>Mengatasi Masalah CSS Overflow & Z-Index</h4>
      <p class="desc">
        Kotak ini memiliki CSS <code>overflow: hidden</code>. Jika modal biasa dirender di sini, modal akan terpotong. Dengan <code>Dialog</code> PrimeVue (yang memanfaatkan Teleport secara internal) dan custom <code>&lt;Teleport to="body"&gt;</code>, elemen dipindahkan langsung ke tag <code>&lt;body&gt;</code>!
      </p>

      <div class="btn-group">
        <Button 
          label="Buka PrimeVue Dialog (Teleport)" 
          severity="success" 
          @click="showModal = true" 
        >
          <template #icon><LucideIcon name="ExternalLink" size="14" /></template>
        </Button>
        <Button 
          label="Munculkan Toast (Teleport)" 
          severity="info" 
          :outlined="true"
          @click="triggerToast" 
        >
          <template #icon><LucideIcon name="Bell" size="14" /></template>
        </Button>
      </div>

      <!-- 1. PrimeVue Dialog (Built on Teleport) -->
      <Dialog 
        v-model:visible="showModal" 
        modal 
        header="🚀 Modal Diteleportasikan ke Body!" 
        :style="{ width: '30rem' }"
      >
        <p class="m-0">
          Elemen ini berada di level paling atas HTML DOM (<code>document.body</code>) sehingga bebas dari batasan styling container induk.
        </p>
        <template #footer>
          <Button label="Tutup" text severity="secondary" @click="showModal = false" />
          <Button label="Selesai" severity="success" @click="showModal = false" autofocus />
        </template>
      </Dialog>

      <!-- 2. Custom Teleport Floating Toast -->
      <Teleport to="body">
        <Transition name="slide-toast">
          <div v-if="showToast" class="teleport-toast">
            <span class="toast-icon">✨</span>
            <span>{{ toastMessage }}</span>
          </div>
        </Transition>
      </Teleport>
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
.overflow-parent {
  overflow: hidden;
  position: relative;
}
h4 { margin: 0 0 0.5rem 0; color: var(--text-main); }
.desc { color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.25rem; }
.btn-group {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.m-0 { margin: 0; color: var(--text-main); line-height: 1.6; }
</style>

<!-- Global Styles for Teleported Elements (living in <body>) -->
<style>
.teleport-toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #0f172a;
  color: #38bdf8;
  border: 1px solid #38bdf8;
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  gap: 0.6rem;
  z-index: 10000;
  font-size: 0.85rem;
  font-weight: 600;
}

.slide-toast-enter-active, .slide-toast-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-toast-enter-from, .slide-toast-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
</style>
