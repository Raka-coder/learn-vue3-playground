<script setup>
import GrandChild from './GrandChild.vue'
</script>

<template>
  <div class="middle-child">
    <h4>🧑 Komponen Anak Tengah (Middle Component)</h4>
    <p class="note">Komponen ini TIDAK menerima props tema dan TIDAK meneruskan props apapun!</p>
    <GrandChild />
  </div>
</template>

<style scoped>
.middle-child {
  padding: 1rem;
  background: #f1f5f9;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
}
h4 { margin: 0 0 0.25rem 0; color: #334155; }
.note { font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem; }
</style>
