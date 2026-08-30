<script setup>
import LucideIcon from '../common/LucideIcon.vue'

defineProps({
  prevModule: {
    type: Object,
    default: null
  },
  nextModule: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['navigate'])
</script>

<template>
  <footer class="bottom-nav">
    <!-- Prev Module Card -->
    <button 
      v-if="prevModule" 
      class="nav-card prev-card"
      @click="emit('navigate', prevModule)"
    >
      <div class="card-arrow">
        <LucideIcon name="ChevronLeft" size="20" />
      </div>
      <div class="card-text">
        <span class="nav-hint">Materi Sebelumnya</span>
        <strong class="nav-name">{{ prevModule.title }}</strong>
      </div>
    </button>
    <div v-else class="nav-card placeholder"></div>

    <!-- Next Module Card -->
    <button 
      v-if="nextModule" 
      class="nav-card next-card"
      @click="emit('navigate', nextModule)"
    >
      <div class="card-text">
        <span class="nav-hint">Materi Selanjutnya</span>
        <strong class="nav-name">{{ nextModule.title }}</strong>
      </div>
      <div class="card-arrow">
        <LucideIcon name="ChevronRight" size="20" />
      </div>
    </button>
    <div v-else class="nav-card placeholder"></div>
  </footer>
</template>

<style scoped>
.bottom-nav {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

.nav-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--bg-card) !important;
  border: 1px solid var(--border-color) !important;
  border-radius: 10px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  box-shadow: var(--shadow-sm);
}

.nav-card:hover {
  border-color: var(--accent-color) !important;
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.next-card {
  justify-content: space-between;
  text-align: right;
}

.card-text {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  flex: 1;
}

.nav-hint {
  font-size: 0.72rem;
  color: var(--text-muted);
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.nav-name {
  font-size: 0.9rem;
  color: var(--text-main);
  line-height: 1.3;
}

.card-arrow {
  color: var(--accent-color);
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-card.placeholder {
  visibility: hidden;
  border: none;
  background: transparent !important;
  box-shadow: none;
}
</style>
