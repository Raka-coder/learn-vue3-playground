<script setup>
import { ref } from 'vue'
import Checkbox from 'primevue/checkbox'
import Slider from 'primevue/slider'

const isActive = ref(true)
const hasError = ref(false)
const isRounded = ref(true)

// Dynamic Style
const textColor = ref('#10b981')
const paddingSize = ref(16)
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Essentials #4</span>
      <h3>Class & Style Bindings (<code>:class</code> & <code>:style</code>)</h3>
    </div>

    <div class="grid">
      <!-- 1. Class Binding -->
      <div class="box">
        <h4>1. Dynamic <code>:class</code> (PrimeVue Checkbox)</h4>
        <div 
          class="preview-box"
          :class="{
            'is-active': isActive,
            'is-error': hasError,
            'is-rounded': isRounded
          }"
        >
          Dynamic Classes Applied
        </div>

        <div class="controls">
          <div class="checkbox-field">
            <Checkbox v-model="isActive" :binary="true" inputId="cb-active" />
            <label for="cb-active"><code>is-active</code> (Border Hijau)</label>
          </div>
          <div class="checkbox-field">
            <Checkbox v-model="hasError" :binary="true" inputId="cb-error" />
            <label for="cb-error"><code>is-error</code> (Background Merah)</label>
          </div>
          <div class="checkbox-field">
            <Checkbox v-model="isRounded" :binary="true" inputId="cb-rounded" />
            <label for="cb-rounded"><code>is-rounded</code> (Sudut Membulat)</label>
          </div>
        </div>
      </div>

      <!-- 2. Style Binding -->
      <div class="box">
        <h4>2. Dynamic Inline <code>:style</code> (PrimeVue Slider)</h4>
        <div 
          class="style-preview"
          :style="{
            color: textColor,
            padding: `${paddingSize}px`
          }"
        >
          Teks Kustom dengan Dynamic Style
        </div>

        <div class="controls">
          <div>
            <label class="label-block">Pilih Warna Teks: </label>
            <input type="color" v-model="textColor" class="color-picker" />
          </div>
          <div>
            <label class="label-block">Ukuran Padding: <strong>{{ paddingSize }}px</strong></label>
            <Slider v-model="paddingSize" :min="8" :max="36" class="mt-2" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}
.header { margin-bottom: 1.5rem; }
.badge {
  background: #e0f2fe;
  color: #0369a1;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: var(--text-main); }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.box {
  background: var(--bg-box);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 1rem 0; color: var(--text-main); }
.preview-box {
  padding: 1rem;
  background: var(--bg-card);
  border: 2px solid var(--border-color);
  text-align: center;
  font-weight: 600;
  color: var(--text-main);
  transition: all 0.3s;
}
.preview-box.is-active { border-color: #10b981; color: #059669; }
.preview-box.is-error { background: rgba(239, 68, 68, 0.1); border-color: #ef4444; color: #ef4444; }
.preview-box.is-rounded { border-radius: 16px; }

.style-preview {
  border: 1px dashed var(--border-color);
  background: var(--bg-card);
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
}
.controls {
  margin-top: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: 0.9rem;
}
.checkbox-field {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.checkbox-field label {
  cursor: pointer;
  color: var(--text-main);
}
.label-block {
  display: block;
  font-size: 0.85rem;
  color: var(--text-main);
  margin-bottom: 0.25rem;
}
.color-picker {
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid var(--border-color);
  height: 32px;
  width: 50px;
}
.mt-2 { margin-top: 0.5rem; }
</style>
