<script setup>
import { ref, computed, onMounted } from 'vue'
import { curriculumGroups } from './modules/registry.js'
import StudioNavbar from './components/layout/StudioNavbar.vue'
import StudioSidebar from './components/layout/StudioSidebar.vue'
import ModuleViewer from './components/layout/ModuleViewer.vue'
import StudioBottomNav from './components/layout/StudioBottomNav.vue'

// 1. Theme State (Dark / Light Mode)
const isDarkMode = ref(false)

function toggleTheme() {
  isDarkMode.value = !isDarkMode.value
  updateThemeAttribute()
}

function updateThemeAttribute() {
  if (isDarkMode.value) {
    document.documentElement.setAttribute('data-theme', 'dark')
    document.documentElement.classList.add('p-dark') // PrimeVue v5 dark mode class
    localStorage.setItem('vue3-playground-theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.classList.remove('p-dark')
    localStorage.setItem('vue3-playground-theme', 'light')
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('vue3-playground-theme')
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    isDarkMode.value = true
    updateThemeAttribute()
  }
})

// 2. Navigation State
const activeGroupId = ref('essentials')
const activeModuleId = ref('e1')
const searchQuery = ref('')
const isSearchOpen = ref(false)

// Modul aktif
const currentModule = computed(() => {
  for (const group of curriculumGroups) {
    const found = group.modules.find(m => m.id === activeModuleId.value)
    if (found) {
      return {
        ...found,
        groupId: group.id,
        groupTitle: group.title,
        badgeColor: group.badgeColor
      }
    }
  }
  return curriculumGroups[0].modules[0]
})

// Flat array seluruh modul untuk indexing
const allFlatModules = computed(() => {
  return curriculumGroups.flatMap(g => g.modules.map(m => ({ 
    ...m, 
    groupId: g.id,
    groupTitle: g.title,
    badgeColor: g.badgeColor
  })))
})

const currentModuleIndex = computed(() => {
  return allFlatModules.value.findIndex(m => m.id === activeModuleId.value)
})

const prevModule = computed(() => {
  return currentModuleIndex.value > 0 ? allFlatModules.value[currentModuleIndex.value - 1] : null
})

const nextModule = computed(() => {
  return currentModuleIndex.value < allFlatModules.value.length - 1 ? allFlatModules.value[currentModuleIndex.value + 1] : null
})

// Navigation Handlers
function handleSelectModule(modId, groupId) {
  activeModuleId.value = modId
  if (groupId) activeGroupId.value = groupId
  // Scroll smooth ke atas saat ganti modul
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleNavigate(targetMod) {
  if (targetMod) {
    activeModuleId.value = targetMod.id
    activeGroupId.value = targetMod.groupId
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function handleSelectSearchItem(item) {
  activeModuleId.value = item.id
  activeGroupId.value = item.groupId
  isSearchOpen.value = false
  searchQuery.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="app-root">
    <!-- Topbar Navigation -->
    <StudioNavbar 
      :is-dark-mode="isDarkMode"
      :search-query="searchQuery"
      :is-search-open="isSearchOpen"
      :all-modules="allFlatModules"
      @toggle-theme="toggleTheme"
      @update:search-query="searchQuery = $event"
      @update:is-search-open="isSearchOpen = $event"
      @select-search-item="handleSelectSearchItem"
    />

    <!-- Main Studio Body: Sidebar Kiri + Content Kanan -->
    <div class="studio-body">
      <!-- Sidebar Kiri Scrollable -->
      <StudioSidebar 
        :groups="curriculumGroups"
        :active-group-id="activeGroupId"
        :active-module-id="activeModuleId"
        @select-module="handleSelectModule"
      />

      <!-- Content Area Kanan -->
      <main class="studio-main">
        <div class="content-container">
          <!-- Module Workspace Viewer (Tab Live Demo vs Markdown Docs) -->
          <ModuleViewer :module="currentModule" />

          <!-- Bottom Prev / Next Navigation -->
          <StudioBottomNav 
            :prev-module="prevModule"
            :next-module="nextModule"
            @navigate="handleNavigate"
          />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.studio-body {
  display: flex;
  flex: 1;
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
}

.studio-main {
  flex: 1;
  padding: 2rem 2.5rem;
  overflow-y: auto;
  min-width: 0; /* Mencegah overflow flex container */
}

.content-container {
  max-width: 1100px;
  margin: 0 auto;
}

@media (max-width: 960px) {
  .studio-main {
    padding: 1.25rem 1rem;
  }
}
</style>
