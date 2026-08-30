<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import Message from 'primevue/message'
import LucideIcon from '../../../components/common/LucideIcon.vue'

const currentPath = ref('/home')
const isAuthenticated = ref(false)
const navWarning = ref('')

function navigateTo(path) {
  navWarning.value = ''
  
  if (path === '/admin' && !isAuthenticated.value) {
    navWarning.value = 'Akses Ditolak: Halaman /admin membutuhkan autentikasi login!'
    return
  }
  
  currentPath.value = path
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Scaling Up #2</span>
      <h3>SPA Routing & Navigation Guards</h3>
    </div>

    <!-- Router Bar -->
    <div class="router-bar">
      <div class="url-input">
        <span class="protocol">https://app.vue/</span>
        <strong>{{ currentPath.substring(1) }}</strong>
      </div>
      <div class="auth-toggle">
        <Checkbox v-model="isAuthenticated" :binary="true" inputId="auth-check" />
        <label for="auth-check">Status: <strong>{{ isAuthenticated ? 'Logged In 🔓' : 'Guest 🔒' }}</strong></label>
      </div>
    </div>

    <div class="box">
      <!-- Navigation Links (<RouterLink>) -->
      <div class="nav-links">
        <Button 
          label="Home" 
          size="small"
          :severity="currentPath === '/home' ? 'success' : 'secondary'"
          :outlined="currentPath !== '/home'"
          @click="navigateTo('/home')"
        >
          <template #icon><LucideIcon name="Home" size="14" /></template>
        </Button>
        <Button 
          label="Courses" 
          size="small"
          :severity="currentPath === '/courses' ? 'success' : 'secondary'"
          :outlined="currentPath !== '/courses'"
          @click="navigateTo('/courses')"
        >
          <template #icon><LucideIcon name="Book" size="14" /></template>
        </Button>
        <Button 
          label="Admin (Protected 🛡️)" 
          size="small"
          :severity="currentPath === '/admin' ? 'success' : 'secondary'"
          :outlined="currentPath !== '/admin'"
          @click="navigateTo('/admin')"
        >
          <template #icon><LucideIcon name="Lock" size="14" /></template>
        </Button>
      </div>

      <!-- Peringatan Navigation Guard (PrimeVue Message) -->
      <div v-if="navWarning" class="mb-3">
        <Message severity="error" :closable="false">
          {{ navWarning }}
        </Message>
      </div>

      <!-- Router View Viewport (<RouterView>) -->
      <div class="router-viewport">
        <div v-if="currentPath === '/home'">
          <h4>🏠 Halaman Beranda</h4>
          <p>Selamat datang di platform belajar Vue 3 Single Page Application.</p>
        </div>
        <div v-else-if="currentPath === '/courses'">
          <h4>📚 Halaman Katalog Kursus</h4>
          <p>Daftar kursus Vue 3, Pinia, dan Nuxt 3 tersedia di sini.</p>
        </div>
        <div v-else-if="currentPath === '/admin'">
          <h4>👑 Halaman Dashboard Admin</h4>
          <p>Area rahasia! Anda berhasil masuk karena status autentikasi aktif.</p>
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
.router-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  background: #0f172a;
  color: #38bdf8;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  font-family: monospace;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
.protocol { color: #94a3b8; }
.auth-toggle {
  color: #f8fafc;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
.auth-toggle label {
  cursor: pointer;
}
.box {
  background: var(--bg-box);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.25rem;
}
.nav-links {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.mb-3 { margin-bottom: 0.75rem; }
.router-viewport {
  background: var(--bg-card);
  padding: 1.5rem;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  min-height: 100px;
}
.router-viewport h4 { margin-top: 0; color: var(--text-main); }
</style>
