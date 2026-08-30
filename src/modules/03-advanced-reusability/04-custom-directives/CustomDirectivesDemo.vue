<script setup>
import { ref } from 'vue'

const highlightColor = ref('#fef08a')

// Custom Directive: v-focus
const vFocus = {
  mounted: (el) => el.focus()
}

// Custom Directive: v-highlight (dengan argumen binding)
const vHighlight = {
  mounted: (el, binding) => {
    el.style.backgroundColor = binding.value || '#fef08a'
    el.style.padding = '0.2rem 0.4rem'
    el.style.borderRadius = '4px'
  },
  updated: (el, binding) => {
    el.style.backgroundColor = binding.value || '#fef08a'
  }
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Advanced #4</span>
      <h3>Custom Directives (<code>v-focus</code> & <code>v-highlight</code>)</h3>
    </div>

    <div class="grid">
      <!-- 1. v-focus -->
      <div class="box">
        <h4>1. <code>v-focus</code> Directive</h4>
        <p class="desc">Input ini otomatis fokus saat komponen mount via <code>v-focus</code>:</p>
        <input v-focus placeholder="Input dengan v-focus" class="custom-input" />
      </div>

      <!-- 2. v-highlight -->
      <div class="box">
        <h4>2. <code>v-highlight</code> Directive</h4>
        <p class="desc">Menyorot teks dengan warna reaktif:</p>
        <p>
          Vue 3 adalah framework yang <span v-highlight="highlightColor">sangat fleksibel dan bertenaga</span> untuk developer.
        </p>

        <div style="margin-top: 1rem; display: flex; align-items: center; gap: 0.5rem;">
          <label>Warna Sorotan: </label>
          <input type="color" v-model="highlightColor" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.header { margin-bottom: 1.5rem; }
.badge {
  background: #fef3c7;
  color: #b45309;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: #0f172a; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 0.5rem 0; color: #334155; }
.desc { color: #64748b; font-size: 0.85rem; margin-bottom: 1rem; }
.custom-input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
</style>
