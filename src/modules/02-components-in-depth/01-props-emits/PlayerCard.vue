<script setup>
import Button from 'primevue/button'
import Badge from 'primevue/badge'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const props = defineProps({
  player: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.name && typeof value.score === 'number'
    }
  },
  rank: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['add-point', 'reset-point'])
</script>

<template>
  <div class="player-card">
    <div class="info">
      <Badge :value="'#' + rank" severity="secondary" />
      <h4>{{ player.name }}</h4>
      <Badge :value="player.score + ' Poin'" severity="success" />
    </div>
    <div class="actions">
      <Button label="+1 Poin" size="small" severity="success" @click="emit('add-point', player.id)">
        <template #icon><LucideIcon name="Plus" size="14" /></template>
      </Button>
      <Button label="Reset" size="small" severity="warn" :outlined="true" @click="emit('reset-point', player.id)">
        <template #icon><LucideIcon name="RotateCcw" size="14" /></template>
      </Button>
    </div>
  </div>
</template>

<style scoped>
.player-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  margin-bottom: 0.5rem;
}
.info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
h4 { margin: 0; color: var(--text-main); font-size: 0.95rem; }
.actions {
  display: flex;
  gap: 0.4rem;
}
</style>
