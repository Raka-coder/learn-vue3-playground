<script setup>
import { ref } from 'vue'
import LucideIcon from '../common/LucideIcon.vue'
import MarkdownReader from '../common/MarkdownReader.vue'

const props = defineProps({
  module: {
    type: Object,
    required: true
  }
})

// Tab Mode: 'demo' (Live Playground) atau 'docs' (Teori & Konsep)
const activeTab = ref('demo')
</script>

<template>
  <div class="module-viewer">
    <!-- Header Meta & Tab Switcher Bar -->
    <header class="viewer-header">
      <div class="meta-info">
        <div class="breadcrumb">
          <span class="group-badge" :style="{ backgroundColor: module.badgeColor }">
            {{ module.groupTitle }}
          </span>
          <span class="sep">/</span>
          <span class="mod-path"><code>{{ module.path }}</code></span>
        </div>
        <h2 class="module-title">{{ module.title }}</h2>
      </div>

      <!-- Tab View Mode Switcher -->
      <div class="view-tabs">
        <button 
          :class="{ active: activeTab === 'demo' }"
          @click="activeTab = 'demo'"
          class="tab-btn"
        >
          <LucideIcon name="Play" size="14" />
          <span>Live Playground</span>
        </button>
        <button 
          :class="{ active: activeTab === 'docs' }"
          @click="activeTab = 'docs'"
          class="tab-btn"
        >
          <LucideIcon name="FileCode" size="14" />
          <span>Materi & Dokumentasi</span>
        </button>
      </div>
    </header>

    <!-- Main Content Canvas -->
    <div class="viewer-content">
      <!-- 1. Live Interactive Demo Canvas -->
      <div v-show="activeTab === 'demo'" class="demo-canvas">
        <component :is="module.component" />
      </div>

      <!-- 2. Documentation & Concept Reader -->
      <div v-show="activeTab === 'docs'" class="docs-canvas">
        <MarkdownReader :markdown="module.doc" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.module-viewer {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.viewer-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border-color);
}

.meta-info {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.8rem;
}

.group-badge {
  color: white;
  font-weight: 700;
  font-size: 0.72rem;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
}

.sep {
  color: var(--text-muted);
}

.mod-path code {
  color: var(--text-muted);
  font-size: 0.75rem;
}

.module-title {
  margin: 0;
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--text-main);
  letter-spacing: -0.02em;
}

/* View Mode Tabs */
.view-tabs {
  display: flex;
  background: var(--bg-subtle);
  padding: 0.3rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  gap: 0.25rem;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.85rem;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent !important;
  color: var(--text-muted) !important;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-btn.active {
  background: var(--bg-card) !important;
  color: var(--text-main) !important;
  border-color: var(--border-color);
  box-shadow: var(--shadow-sm);
}

.tab-btn.active :deep(.lucide-icon) {
  color: var(--accent-color);
}

/* Canvas Area */
.viewer-content {
  width: 100%;
}

.docs-canvas {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: var(--shadow-sm);
}
</style>
