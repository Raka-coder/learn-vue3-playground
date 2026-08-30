<script setup>
import { ref, onMounted } from 'vue'
import Button from 'primevue/button'
import ToggleSwitch from 'primevue/toggleswitch'
import ProgressSpinner from 'primevue/progressspinner'
import Message from 'primevue/message'
import Tag from 'primevue/tag'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const users = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const shouldFail = ref(false)

async function fetchUsers() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    await new Promise(resolve => setTimeout(resolve, 800))

    if (shouldFail.value) {
      throw new Error('500 Internal Server Error: Gagal menghubungi server database!')
    }

    users.value = [
      { id: 1, name: 'Budi Santoso', email: 'budi@example.com', role: 'Fullstack Dev' },
      { id: 2, name: 'Siti Rahma', email: 'siti@example.com', role: 'UI/UX Designer' },
      { id: 3, name: 'Ahmad Fauzi', email: 'ahmad@example.com', role: 'DevOps Engineer' }
    ]
  } catch (err) {
    errorMessage.value = err.message || 'Terjadi kesalahan tidak terduga.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Scaling Up #3</span>
      <h3>API Data Fetching (Loading, Error & Retry States)</h3>
    </div>

    <div class="box">
      <!-- Toolbar Filter / Simulasi -->
      <div class="toolbar">
        <Button 
          label="Muat Ulang Data" 
          severity="success" 
          size="small"
          :loading="isLoading" 
          @click="fetchUsers" 
        >
          <template #icon><LucideIcon name="RefreshCw" size="14" /></template>
        </Button>
        
        <div class="toggle-fail">
          <ToggleSwitch v-model="shouldFail" />
          <span>Simulasikan Error Server (500)</span>
        </div>
      </div>

      <!-- State 1: Loading State (PrimeVue ProgressSpinner) -->
      <div v-if="isLoading" class="state-loading">
        <ProgressSpinner style="width: 40px; height: 40px;" strokeWidth="4" />
        <p>Mengambil data dari API server...</p>
      </div>

      <!-- State 2: Error State (PrimeVue Message) -->
      <div v-else-if="errorMessage" class="state-error-wrapper">
        <Message severity="error" :closable="false">
          {{ errorMessage }}
        </Message>
        <Button 
          label="Coba Lagi (Retry)" 
          severity="danger" 
          size="small" 
          class="mt-2" 
          @click="fetchUsers" 
        >
          <template #icon><LucideIcon name="RotateCcw" size="14" /></template>
        </Button>
      </div>

      <!-- State 3: Success State -->
      <div v-else class="state-success">
        <div v-for="user in users" :key="user.id" class="user-row">
          <div>
            <strong>{{ user.name }}</strong>
            <div class="email">{{ user.email }}</div>
          </div>
          <Tag :value="user.role" severity="info" />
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
  background: #ede9fe;
  color: #6d28d9;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: var(--text-main); }
.box {
  background: var(--bg-box);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.25rem;
}
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}
.toggle-fail {
  font-size: 0.85rem;
  color: #ef4444;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.state-loading {
  text-align: center;
  padding: 2rem;
  color: var(--text-muted);
}
.state-error-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.mt-2 { margin-top: 0.5rem; }
.user-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  margin-bottom: 0.5rem;
}
.email { font-size: 0.8rem; color: var(--text-muted); }
</style>
