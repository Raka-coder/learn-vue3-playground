<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Select from 'primevue/select'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const showBox = ref(true)
const transitionType = ref('fade')

const transitionOptions = [
  { label: 'Fade Transition', value: 'fade' },
  { label: 'Slide Transition', value: 'slide' },
  { label: 'Bounce Scale Transition', value: 'bounce' }
]
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Built-in Components #1</span>
      <h3><code>&lt;Transition&gt;</code> (Enter & Leave Animations)</h3>
    </div>

    <div class="box">
      <h4>Animasi Transisi Elemen Tunggal</h4>
      <p class="desc">
        Membungkus elemen dengan <code>&lt;Transition name="..."&gt;</code> untuk menerapkan animasi CSS otomatis saat <code>v-if</code> atau <code>v-show</code> berubah.
      </p>

      <div class="controls">
        <Button 
          :label="showBox ? 'Sembunyikan Elemen' : 'Tampilkan Elemen'" 
          severity="success" 
          size="small" 
          @click="showBox = !showBox" 
        >
          <template #icon>
            <LucideIcon :name="showBox ? 'EyeOff' : 'Eye'" size="14" />
          </template>
        </Button>

        <div class="select-group">
          <label>Pilih Efek Animasi:</label>
          <Select 
            v-model="transitionType" 
            :options="transitionOptions" 
            optionLabel="label" 
            optionValue="value" 
            size="small" 
            style="min-width: 200px;"
          />
        </div>
      </div>

      <div class="canvas-area">
        <Transition :name="transitionType" mode="out-in">
          <div v-if="showBox" :key="transitionType" class="animated-card">
            <div class="card-icon">✨</div>
            <div>
              <h5>Elemen Transisi Vue ({{ transitionType }})</h5>
              <p>Vue mengelola class CSS <code>-enter-active</code> dan <code>-leave-active</code> secara otomatis.</p>
            </div>
          </div>
          <div v-else class="placeholder-box">
            Elemen sedang tersembunyi (unmounted dari DOM).
          </div>
        </Transition>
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
.controls {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}
.select-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
}
.canvas-area {
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-subtle);
  border-radius: 8px;
  padding: 1.5rem;
}
.animated-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 1rem 1.25rem;
  border-radius: 8px;
  box-shadow: var(--shadow-sm);
  max-width: 480px;
}
.card-icon { font-size: 1.8rem; }
.animated-card h5 { margin: 0 0 0.25rem 0; color: var(--text-main); font-size: 0.95rem; }
.animated-card p { margin: 0; font-size: 0.82rem; color: var(--text-muted); }
.placeholder-box {
  color: var(--text-muted);
  font-style: italic;
  font-size: 0.85rem;
}

/* 1. Fade Transition */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

/* 2. Slide Transition */
.slide-enter-active, .slide-leave-active {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
}
.slide-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}
.slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* 3. Bounce Transition */
.bounce-enter-active {
  animation: bounce-in 0.4s;
}
.bounce-leave-active {
  animation: bounce-in 0.3s reverse;
}
@keyframes bounce-in {
  0% { transform: scale(0); opacity: 0; }
  60% { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); }
}
</style>
