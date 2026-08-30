<script setup>
import { ref, defineAsyncComponent } from 'vue'

const showHeavyAnalytics = ref(false)

// Menggunakan defineAsyncComponent untuk lazy-load modul berat
const HeavyAnalyticsChart = defineAsyncComponent(() => {
  return new Promise((resolve) => {
    // Simulasi delay download chunk network komponen 1.2 detik
    setTimeout(() => {
      resolve({
        template: `
          <div style="background: #0f172a; color: #38bdf8; padding: 1.5rem; border-radius: 8px; font-family: monospace;">
            <h5 style="margin: 0 0 0.5rem 0; color: #4ade80;">📈 Heavy Analytics Engine Loaded (Lazy Chunk)</h5>
            <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">Komponen berat ini baru di-download dari server saat Anda mengklik tombol!</p>
            <div style="display: flex; gap: 0.5rem; margin-top: 1rem; align-items: flex-end; height: 60px;">
              <div style="width: 20px; height: 30px; background: #38bdf8; border-radius: 2px;"></div>
              <div style="width: 20px; height: 50px; background: #818cf8; border-radius: 2px;"></div>
              <div style="width: 20px; height: 40px; background: #c084fc; border-radius: 2px;"></div>
              <div style="width: 20px; height: 60px; background: #4ade80; border-radius: 2px;"></div>
            </div>
          </div>
        `
      })
    }, 1200)
  })
})
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Scaling Up #4</span>
      <h3>Async Components (Code Splitting & Lazy Load)</h3>
    </div>

    <div class="box">
      <h4>Optimasi Ukuran Bundle JavaScript</h4>
      <p class="desc">
        Komponen di bawah di-download secara *on-demand* via <code>defineAsyncComponent</code> hanya saat tombol ditekan.
      </p>

      <button 
        class="btn-primary" 
        @click="showHeavyAnalytics = !showHeavyAnalytics"
      >
        {{ showHeavyAnalytics ? 'Sembunyikan Grafik' : '📥 Download & Buka Grafik Berat' }}
      </button>

      <div style="margin-top: 1.25rem;">
        <Suspense v-if="showHeavyAnalytics">
          <!-- Komponen Async Utama -->
          <template #default>
            <HeavyAnalyticsChart />
          </template>

          <!-- Fallback UI saat chunk sedang di-download -->
          <template #fallback>
            <div class="suspense-fallback">
              <span class="pulse-dot"></span>
              <span>Mengunduh chunk bundle komponen dari server...</span>
            </div>
          </template>
        </Suspense>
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
  background: #ede9fe;
  color: #6d28d9;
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
button.btn-primary {
  background: #42b883;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
}
.suspense-fallback {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: #fffbeb;
  border: 1px dashed #f59e0b;
  color: #b45309;
  border-radius: 6px;
  font-size: 0.85rem;
}
.pulse-dot {
  width: 10px;
  height: 10px;
  background: #f59e0b;
  border-radius: 50%;
  animation: pulse 1s infinite alternate;
}
@keyframes pulse {
  from { opacity: 0.4; }
  to { opacity: 1; transform: scale(1.2); }
}
</style>
