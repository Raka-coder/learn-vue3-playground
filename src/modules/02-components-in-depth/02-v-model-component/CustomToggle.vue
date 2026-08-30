<script setup>
// Menggunakan macro modern defineModel dari Vue 3.4+
const isChecked = defineModel({ default: false })
</script>

<template>
  <button 
    class="custom-toggle" 
    :class="{ active: isChecked }"
    @click="isChecked = !isChecked"
  >
    <span class="indicator"></span>
    <span class="label">{{ isChecked ? 'AKTIF' : 'NONAKTIF' }}</span>
  </button>
</template>

<style scoped>
.custom-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 0.8rem;
  border-radius: 9999px;
  border: 1px solid #cbd5e1;
  background: #f1f5f9;
  cursor: pointer;
  font-weight: bold;
  font-size: 0.8rem;
  transition: all 0.2s;
}
.indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #94a3b8;
}
.custom-toggle.active {
  background: #ecfdf5;
  border-color: #10b981;
  color: #065f46;
}
.custom-toggle.active .indicator {
  background: #10b981;
}
</style>
