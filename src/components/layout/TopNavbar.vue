<script setup>
import QuickSearch from './QuickSearch.vue'

defineProps({
  groups: {
    type: Array,
    required: true
  },
  activeGroupId: {
    type: String,
    required: true
  },
  isDarkMode: {
    type: Boolean,
    required: true
  },
  searchQuery: {
    type: String,
    default: ''
  },
  isSearchOpen: {
    type: Boolean,
    default: false
  },
  allModules: {
    type: Array,
    required: true
  }
})

const emit = defineEmits([
  'select-group', 
  'toggle-theme', 
  'update:searchQuery', 
  'update:isSearchOpen', 
  'select-search-item'
])
</script>

<template>
  <header class="top-nav-primary">
    <div class="nav-container">
      <!-- Brand / Logo -->
      <div class="brand">
        <div class="logo-box">
          <svg viewBox="0 0 128 128" width="28" height="28" class="vue-logo">
            <path fill="#42b883" d="M78.8,10L64,35.4L49.2,10H0l64,110l64-110H78.8z"/>
            <path fill="#35495e" d="M78.8,10L64,35.4L49.2,10H25.6L64,76l38.4-66H78.8z"/>
          </svg>
        </div>
        <div class="brand-text">
          <h1>Vue 3 Studio</h1>
          <span class="version-tag">Composition API</span>
        </div>
      </div>

      <!-- 5 Category Tabs -->
      <nav class="category-tabs">
        <button 
          v-for="group in groups" 
          :key="group.id"
          :class="{ active: activeGroupId === group.id }"
          @click="emit('select-group', group.id)"
          class="cat-btn"
        >
          <span class="cat-dot" :style="{ backgroundColor: group.badgeColor }"></span>
          <span class="cat-label">{{ group.title.replace(/^\d+\.\s*/, '') }}</span>
        </button>
      </nav>

      <!-- Right Actions: Search & Dark Mode -->
      <div class="nav-actions">
        <QuickSearch 
          :query="searchQuery"
          :is-open="isSearchOpen"
          :modules="allModules"
          @update:query="emit('update:searchQuery', $event)"
          @update:is-open="emit('update:isSearchOpen', $event)"
          @select="emit('select-search-item', $event)"
        />

        <!-- Dark / Light Mode Switch -->
        <button 
          class="theme-toggle-btn" 
          @click="emit('toggle-theme')" 
          :title="isDarkMode ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'"
        >
          <span v-if="isDarkMode">☀️ Light</span>
          <span v-else>🌙 Dark</span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.top-nav-primary {
  background: var(--bg-header);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: var(--shadow-sm);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.6rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

/* Brand */
.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}
.logo-box {
  display: flex;
  align-items: center;
  justify-content: center;
}
.brand-text h1 {
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-main);
  margin: 0;
}
.version-tag {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-weight: 500;
}

/* Category Tabs */
.category-tabs {
  display: flex;
  gap: 0.4rem;
  align-items: center;
  flex-wrap: wrap;
}
.cat-btn {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.cat-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-main);
}
.cat-btn.active {
  background: var(--bg-subtle);
  color: var(--text-main);
  border-color: var(--border-color);
  box-shadow: var(--shadow-sm);
}
.cat-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

/* Right Actions */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}
.theme-toggle-btn {
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background: var(--bg-card);
  color: var(--text-main);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.theme-toggle-btn:hover {
  background: var(--bg-subtle);
  border-color: var(--border-subtle);
}

@media (max-width: 900px) {
  .nav-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
  .category-tabs {
    width: 100%;
    overflow-x: auto;
    padding-bottom: 0.25rem;
  }
  .nav-actions {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
