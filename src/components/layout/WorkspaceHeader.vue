<script setup>
defineProps({
  module: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="workspace-meta">
    <div class="meta-left">
      <span class="badge" :style="{ backgroundColor: module.badgeColor }">
        {{ module.groupTitle }}
      </span>
      <span class="separator">/</span>
      <h2 class="active-title">{{ module.title }}</h2>
    </div>
    <div class="meta-right">
      📁 <code>src/modules/{{ module.path }}</code>
    </div>
  </div>
</template>

<style scoped>
.workspace-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}
.meta-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.badge {
  color: white;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
}
.separator {
  color: var(--text-muted);
}
.active-title {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-main);
}
.meta-right {
  font-size: 0.8rem;
  color: var(--text-muted);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
}
.meta-right code {
  color: var(--accent-text);
  font-weight: 600;
}
</style>
