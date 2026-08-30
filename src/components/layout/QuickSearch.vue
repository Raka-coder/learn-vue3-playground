<script setup>
import { computed } from 'vue'
import AutoComplete from 'primevue/autocomplete'
import LucideIcon from '../common/LucideIcon.vue'

const props = defineProps({
  query: {
    type: String,
    default: ''
  },
  isOpen: {
    type: Boolean,
    default: false
  },
  modules: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update:query', 'update:isOpen', 'select'])

const filteredModules = computed(() => {
  if (!props.query.trim()) return []
  const q = props.query.toLowerCase()
  return props.modules.filter(m => 
    m.title.toLowerCase().includes(q) || m.path.toLowerCase().includes(q)
  )
})

function search(event) {
  emit('update:query', event.query)
}

function onOptionSelect(event) {
  emit('select', event.value)
}
</script>

<template>
  <div class="search-wrapper">
    <AutoComplete 
      :model-value="query"
      :suggestions="filteredModules"
      option-label="title"
      placeholder="Cari materi (ref, props, router, xss...)"
      class="quick-search-autocomplete"
      @complete="search"
      @item-select="onOptionSelect"
    >
      <template #option="slotProps">
        <div class="search-option">
          <span class="option-title">{{ slotProps.option.title }}</span>
          <span class="option-path">{{ slotProps.option.path }}</span>
        </div>
      </template>
      <template #empty>
        <div class="search-empty">Tidak ada materi yang cocok.</div>
      </template>
    </AutoComplete>
    <LucideIcon name="Search" size="15" class="search-icon" />
  </div>
</template>

<style scoped>
.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

:deep(.p-autocomplete) {
  width: 100%;
}

:deep(.p-autocomplete-input) {
  width: 100%;
  padding-left: 2.2rem;
  border-radius: 8px;
  font-size: 0.85rem;
  background: var(--bg-card);
  color: var(--text-main);
  border: 1px solid var(--border-color);
}

:deep(.p-autocomplete-input:focus) {
  border-color: var(--accent-color);
  box-shadow: 0 0 0 2px var(--accent-subtle);
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
  z-index: 2;
}

.search-option {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.option-title {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text-main);
}

.option-path {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.search-empty {
  padding: 0.5rem;
  font-size: 0.82rem;
  color: var(--text-muted);
  text-align: center;
}
</style>
