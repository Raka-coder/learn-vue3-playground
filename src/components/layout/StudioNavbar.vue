<script setup>
import Button from 'primevue/button'
import LucideIcon from '../common/LucideIcon.vue'
import QuickSearch from './QuickSearch.vue'

defineProps({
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
  'toggle-theme', 
  'update:searchQuery', 
  'update:isSearchOpen', 
  'select-search-item'
])
</script>

<template>
  <header class="studio-navbar">
    <div class="navbar-content">
      <!-- Brand Area -->
      <div class="brand">
        <div class="logo-box">
          <svg viewBox="0 0 128 128" width="30" height="30" class="vue-logo">
            <path fill="#42b883" d="M78.8,10L64,35.4L49.2,10H0l64,110l64-110H78.8z"/>
            <path fill="#35495e" d="M78.8,10L64,35.4L49.2,10H25.6L64,76l38.4-66H78.8z"/>
          </svg>
        </div>
        <div class="brand-info">
          <h1>Vue 3 Studio</h1>
          <!-- <span class="version-tag">PrimeVue v5 & Lucide Icons</span> -->
        </div>
      </div>

      <!-- Center / Search Area -->
      <div class="search-section">
        <QuickSearch 
          :query="searchQuery"
          :is-open="isSearchOpen"
          :modules="allModules"
          @update:query="emit('update:searchQuery', $event)"
          @update:is-open="emit('update:isSearchOpen', $event)"
          @select="emit('select-search-item', $event)"
        />
      </div>

      <!-- Right Actions: PrimeVue Button Theme Switcher -->
      <div class="navbar-actions">
        <Button 
          :outlined="true"
          severity="secondary"
          class="theme-btn"
          rounded
          @click="emit('toggle-theme')" 
          :title="isDarkMode ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'"
        >
          <template #icon>
            <LucideIcon :name="isDarkMode ? 'Sun' : 'Moon'" size="16" />
          </template>
        </Button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.studio-navbar {
  background: var(--bg-header);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 60;
  height: 61px;
  box-shadow: var(--shadow-sm);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.navbar-content {
  max-width: 1600px;
  height: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.brand-info h1 {
  font-size: 1.15rem;
  font-weight: 800;
  margin: 0;
  color: var(--text-main);
  letter-spacing: -0.02em;
}

.version-tag {
  font-size: 0.7rem;
  color: var(--text-muted);
}

.search-section {
  flex: 1;
  max-width: 440px;
  display: flex;
  justify-content: center;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.theme-btn {
  width: 38px !important;
  height: 38px !important;
  padding: 0 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  border-radius: 50% !important;
}

.theme-btn :deep(.p-button-icon) {
  margin: 0 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}
</style>
