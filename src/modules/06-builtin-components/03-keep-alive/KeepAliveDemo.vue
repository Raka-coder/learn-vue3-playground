<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import ToggleSwitch from 'primevue/toggleswitch'

// Tab Form Input (Membuktikan state tidak hilang)
const TabForm = {
  name: 'TabForm',
  setup() {
    const username = ref('')
    const note = ref('')
    return { username, note }
  },
  template: `
    <div style="background: var(--bg-card); padding: 1.25rem; border-radius: 8px; border: 1px solid var(--border-color);">
      <h5 style="margin: 0 0 0.75rem 0; color: var(--text-main);">📝 Formulir Registrasi (Ketik sesuatu di bawah)</h5>
      <div style="display: flex; flex-direction: column; gap: 0.6rem; max-width: 400px;">
        <input v-model="username" placeholder="Masukkan nama lengkap..." class="p-inputtext p-component" style="padding: 0.5rem 0.75rem; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-card); color: var(--text-main);" />
        <textarea v-model="note" rows="2" placeholder="Tulis bio atau catatan..." class="p-textarea p-component" style="padding: 0.5rem 0.75rem; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-card); color: var(--text-main);"></textarea>
      </div>
      <p style="font-size: 0.8rem; color: var(--accent-text); margin-top: 0.75rem;">
        ✅ Nilai input ini tetap tersimpan utuh meskipun Anda berganti tab!
      </p>
    </div>
  `
}

// Tab Counter
const TabCounter = {
  name: 'TabCounter',
  setup() {
    const count = ref(0)
    return { count }
  },
  template: `
    <div style="background: var(--bg-card); padding: 1.25rem; border-radius: 8px; border: 1px solid var(--border-color);">
      <h5 style="margin: 0 0 0.75rem 0; color: var(--text-main);">🔢 Tab Counter Mandiri</h5>
      <div style="font-size: 1.5rem; font-weight: 800; color: var(--accent-color); margin-bottom: 0.5rem;">{{ count }}</div>
      <button class="p-button p-component p-button-sm p-button-success" @click="count++" style="padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600;">+ Tambah Counter</button>
    </div>
  `
}

const tabs = {
  Formulir: TabForm,
  Counter: TabCounter
}

const currentTab = ref('Formulir')
const useCache = ref(true)
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Built-in Components #3</span>
      <h3><code>&lt;KeepAlive&gt;</code> (Preserving Component State)</h3>
    </div>

    <div class="box">
      <h4>Penyimpanan State Komponen di Memori</h4>
      <p class="desc">
        Bandingkan saat <code>&lt;KeepAlive&gt;</code> aktif (input form tersimpan) dengan saat dinonaktifkan (state ter-reset setiap tab berganti).
      </p>

      <div class="toolbar">
        <div class="tab-pills">
          <Button 
            v-for="(_, name) in tabs" 
            :key="name"
            :label="name"
            :severity="currentTab === name ? 'success' : 'secondary'"
            :outlined="currentTab !== name"
            size="small"
            @click="currentTab = name"
          />
        </div>

        <div class="cache-toggle">
          <ToggleSwitch v-model="useCache" />
          <span>Aktifkan <code>&lt;KeepAlive&gt;</code> (Cache State)</span>
        </div>
      </div>

      <div class="viewport">
        <!-- Menggunakan KeepAlive secara kondisional -->
        <KeepAlive v-if="useCache">
          <component :is="tabs[currentTab]" />
        </KeepAlive>
        <component v-else :is="tabs[currentTab]" />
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
  background: #0ea5e9;
  color: white;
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
h4 { margin: 0 0 0.5rem 0; color: var(--text-main); }
.desc { color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.25rem; }
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
}
.tab-pills {
  display: flex;
  gap: 0.5rem;
}
.cache-toggle {
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
}
.viewport {
  margin-top: 1rem;
}
</style>
