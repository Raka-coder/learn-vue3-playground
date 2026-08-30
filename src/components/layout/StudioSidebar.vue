<script setup>
import { ref } from 'vue'
import Badge from 'primevue/badge'
import LucideIcon from '../common/LucideIcon.vue'

const props = defineProps({
  groups: {
    type: Array,
    required: true
  },
  activeGroupId: {
    type: String,
    required: true
  },
  activeModuleId: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['select-module'])

// State accordion buka/tutup kategori
const openGroups = ref({
  essentials: true,
  components: true,
  builtin: true,
  advanced: true,
  scaling: true,
  'best-practices': true
})

function toggleGroup(groupId) {
  openGroups.value[groupId] = !openGroups.value[groupId]
}
</script>

<template>
  <aside class="studio-sidebar">
    <div class="sidebar-header">
      <div class="header-title">
        <LucideIcon name="BookMarked" size="18" class="icon-accent" />
        <span>Daftar Kurikulum</span>
      </div>
      <Badge 
        :value="groups.reduce((acc, g) => acc + g.modules.length, 0) + ' Modul'" 
        severity="success"
        class="custom-total-badge"
      />
    </div>

    <!-- Scrollable Tree Container -->
    <nav class="sidebar-scroll">
      <div v-for="group in groups" :key="group.id" class="group-section">
        <!-- Group Header Accordion -->
        <button 
          class="group-btn" 
          :class="{ 'group-active': activeGroupId === group.id }"
          @click="toggleGroup(group.id)"
        >
          <div class="group-label">
            <LucideIcon :name="group.icon" size="16" :style="{ color: group.badgeColor }" />
            <span>{{ group.title }}</span>
          </div>
          <div class="group-meta">
            <Badge :value="group.modules.length" severity="secondary" size="small" />
            <LucideIcon 
              name="ChevronRight" 
              size="14" 
              class="chevron" 
              :class="{ 'chevron-open': openGroups[group.id] }" 
            />
          </div>
        </button>

        <!-- Module List -->
        <ul v-show="openGroups[group.id]" class="module-tree">
          <li 
            v-for="(mod, index) in group.modules" 
            :key="mod.id"
            :class="{ active: activeModuleId === mod.id }"
            @click="emit('select-module', mod.id, group.id)"
            class="module-item"
          >
            <span class="item-num">{{ index + 1 }}</span>
            <span class="item-title">{{ mod.title }}</span>
            <span v-if="activeModuleId === mod.id" class="active-dot"></span>
          </li>
        </ul>
      </div>
    </nav>
  </aside>
</template>

<style scoped>
.studio-sidebar {
  width: 320px;
  background: var(--bg-card);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  height: calc(100vh - 61px);
  position: sticky;
  top: 61px;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sidebar-header {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--text-main);
}

.icon-accent {
  color: var(--accent-color);
}

.sidebar-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 0.75rem;
}

.group-section {
  margin-bottom: 0.5rem;
}

.group-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0.75rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent !important;
  color: var(--text-main) !important;
  cursor: pointer;
  font-size: 0.84rem;
  font-weight: 700;
  transition: background 0.15s ease;
}

.group-btn:hover {
  background: var(--bg-subtle) !important;
}

.group-label {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.group-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.chevron {
  color: var(--text-muted);
  transition: transform 0.2s ease;
}

.chevron-open {
  transform: rotate(90deg);
}

.module-tree {
  list-style: none;
  padding: 0.25rem 0 0.5rem 1.25rem;
  margin: 0;
  position: relative;
}

.module-tree::before {
  content: '';
  position: absolute;
  left: 1rem;
  top: 0;
  bottom: 0.5rem;
  width: 1px;
  background: var(--border-color);
}

.module-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.65rem;
  border-radius: 6px;
  font-size: 0.8rem;
  color: var(--text-muted);
  cursor: pointer;
  margin-bottom: 0.15rem;
  position: relative;
  transition: all 0.15s ease;
}

.module-item:hover {
  background: var(--bg-subtle);
  color: var(--text-main);
}

.module-item.active {
  background: var(--accent-subtle);
  color: var(--accent-text);
  font-weight: 700;
}

.item-num {
  font-size: 0.7rem;
  color: var(--text-muted);
  min-width: 14px;
}

.module-item.active .item-num {
  color: var(--accent-color);
  font-weight: 800;
}

.item-title {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.active-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-color);
}

@media (max-width: 960px) {
  .studio-sidebar {
    display: none;
  }
}
</style>
