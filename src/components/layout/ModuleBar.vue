<script setup>
defineProps({
  modules: {
    type: Array,
    required: true
  },
  activeModuleId: {
    type: String,
    required: true
  },
  prevModule: {
    type: Object,
    default: null
  },
  nextModule: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['select-module', 'navigate'])
</script>

<template>
  <nav class="sub-nav-secondary">
    <div class="sub-nav-container">
      <!-- Module Pills List -->
      <div class="module-pills">
        <button 
          v-for="(mod, index) in modules" 
          :key="mod.id"
          :class="{ active: activeModuleId === mod.id }"
          @click="emit('select-module', mod.id)"
          class="pill-btn"
        >
          <span class="pill-number">{{ index + 1 }}</span>
          <span class="pill-title">{{ mod.title }}</span>
        </button>
      </div>

      <!-- Prev / Next Shortcuts -->
      <div class="nav-arrows">
        <button 
          :disabled="!prevModule" 
          @click="prevModule && emit('navigate', prevModule)"
          class="arrow-btn"
          title="Materi Sebelumnya"
        >
          ◀ Prev
        </button>
        <button 
          :disabled="!nextModule" 
          @click="nextModule && emit('navigate', nextModule)"
          class="arrow-btn"
          title="Materi Selanjutnya"
        >
          Next ▶
        </button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.sub-nav-secondary {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 53px;
  z-index: 40;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.sub-nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.4rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  overflow-x: auto;
}
.module-pills {
  display: flex;
  gap: 0.4rem;
  align-items: center;
  flex-wrap: nowrap;
}
.pill-btn {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  background: var(--bg-app);
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;
}
.pill-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-main);
}
.pill-btn.active {
  background: var(--accent-subtle);
  color: var(--accent-text);
  border-color: var(--accent-color);
  font-weight: 700;
}
.pill-number {
  background: var(--bg-card);
  color: var(--text-muted);
  font-size: 0.7rem;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  border: 1px solid var(--border-color);
}
.pill-btn.active .pill-number {
  background: var(--accent-color);
  color: white;
  border-color: var(--accent-color);
}

.nav-arrows {
  display: flex;
  gap: 0.3rem;
  flex-shrink: 0;
}
.arrow-btn {
  padding: 0.3rem 0.6rem;
  font-size: 0.75rem;
  border-radius: 4px;
  border: 1px solid var(--border-color);
  background: var(--bg-app);
  color: var(--text-main);
  cursor: pointer;
  font-weight: 600;
  transition: all 0.15s;
}
.arrow-btn:hover:not(:disabled) {
  background: var(--bg-subtle);
  border-color: var(--border-subtle);
}
.arrow-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
</style>
