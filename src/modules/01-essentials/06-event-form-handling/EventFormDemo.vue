<script setup>
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import InputNumber from 'primevue/inputnumber'
import Textarea from 'primevue/textarea'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const username = ref('')
const age = ref(20)
const feedback = ref('')
const submittedData = ref(null)

function handleSubmit() {
  submittedData.value = {
    username: username.value,
    age: age.value,
    feedback: feedback.value
  }
}

function handleKeyEnter() {
  alert(`Enter ditekan pada username: "${username.value}"`)
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Essentials #6</span>
      <h3>Event Modifiers & Form Binding (PrimeVue Form Components)</h3>
    </div>

    <div class="grid">
      <!-- 1. Form Modifiers -->
      <div class="box">
        <h4>1. <code>v-model</code> Modifiers & PrimeVue Form</h4>
        <form @submit.prevent="handleSubmit" class="form-layout">
          <div>
            <label>Username (<code>.trim</code> & <code>@keyup.enter</code>):</label>
            <InputText 
              v-model.trim="username" 
              @keyup.enter="handleKeyEnter"
              placeholder="Spasi awal/akhir terpotong" 
              class="w-full"
            />
          </div>

          <div>
            <label>Umur (<code>InputNumber</code> otomatis numeric):</label>
            <InputNumber 
              v-model="age" 
              :min="1" 
              :max="120"
              class="w-full"
            />
            <Tag :value="'Tipe data: ' + typeof age" severity="info" class="mt-1" />
          </div>

          <div>
            <label>Feedback (<code>.lazy</code> update saat blur/selesai):</label>
            <Textarea 
              v-model.lazy="feedback" 
              rows="2" 
              placeholder="Ketik lalu klik di luar input" 
              class="w-full"
            />
          </div>

          <Button type="submit" label="Submit Form (.prevent)" severity="success" class="mt-2">
            <template #icon><LucideIcon name="Check" size="14" /></template>
          </Button>
        </form>
      </div>

      <!-- 2. Result Preview -->
      <div class="box">
        <h4>2. Data Tersubmit</h4>
        <div v-if="submittedData" class="json-preview">
          <pre>{{ JSON.stringify(submittedData, null, 2) }}</pre>
        </div>
        <p v-else class="empty">Isi formulir dan klik submit untuk melihat payload data yang terkirim.</p>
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
.form-layout {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}
label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-main);
  margin-bottom: 0.25rem;
}
.w-full {
  width: 100% !important;
}
.mt-1 { margin-top: 0.25rem; }
.mt-2 { margin-top: 0.5rem; }
.json-preview {
  background: var(--code-bg);
  color: var(--code-text);
  padding: 1rem;
  border-radius: 6px;
  font-family: monospace;
  font-size: 0.85rem;
}
.empty {
  color: var(--text-muted);
  text-align: center;
  margin-top: 2rem;
}
</style>
