<script setup>
import { ref, defineAsyncComponent } from 'vue'
import Button from 'primevue/button'
import Skeleton from 'primevue/skeleton'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const reloadKey = ref(0)

// Komponen Async dengan simulasi delay fetching 1 detik
const AsyncUserData = defineAsyncComponent(() => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        template: `
          <div style="background: var(--bg-card); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: 8px;">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--accent-subtle); color: var(--accent-text); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
                👨‍💻
              </div>
              <div>
                <h5 style="margin: 0; color: var(--text-main); font-size: 1rem;">Raka Restu Pratama</h5>
                <span style="font-size: 0.8rem; color: var(--accent-text);">Fullstack Vue 3 Specialist</span>
              </div>
            </div>
            <div style="margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border-color); font-size: 0.85rem; color: var(--text-muted);">
              Data profil berhasil dimuat dan dirender secara mulus melalui slot <code>#default</code> pada <code>&lt;Suspense&gt;</code>.
            </div>
          </div>
        `
      })
    }, 1000)
  })
})

function reloadAsync() {
  reloadKey.value++
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Built-in Components #5</span>
      <h3><code>&lt;Suspense&gt;</code> (Async Components & Fallback Slots)</h3>
    </div>

    <div class="box">
      <h4>Otomasi UI Fallback untuk Komponen Asinkron</h4>
      <p class="desc">
        <code>&lt;Suspense&gt;</code> menampilkan slot <code>#fallback</code> (komponen <code>Skeleton</code> PrimeVue) secara otomatis sampai data di slot <code>#default</code> siap dirender.
      </p>

      <div style="margin-bottom: 1.25rem;">
        <Button 
          label="Muat Ulang Komponen Asinkron" 
          severity="success" 
          size="small" 
          @click="reloadAsync" 
        >
          <template #icon><LucideIcon name="RefreshCw" size="14" /></template>
        </Button>
      </div>

      <div class="suspense-container">
        <Suspense :key="reloadKey">
          <!-- Default Slot: Konten Async -->
          <template #default>
            <AsyncUserData />
          </template>

          <!-- Fallback Slot: PrimeVue Skeleton Loader -->
          <template #fallback>
            <div class="skeleton-card">
              <Skeleton shape="circle" size="48px" />
              <div class="skeleton-lines">
                <Skeleton width="60%" height="1.2rem" class="mb-2" />
                <Skeleton width="40%" height="0.9rem" />
              </div>
            </div>
          </template>
        </Suspense>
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
.suspense-container {
  max-width: 480px;
}

/* Skeleton Container */
.skeleton-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 1.25rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.skeleton-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.mb-2 { margin-bottom: 0.5rem; }
</style>
