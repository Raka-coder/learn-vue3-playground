<script setup>
import { ref } from 'vue'
import ModalBox from './ModalBox.vue'

const showModal = ref(true)
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Components In-Depth #3</span>
      <h3>Slots (Default & Named Slots)</h3>
    </div>

    <div class="box">
      <h4>Modal Component dengan Slots</h4>
      <p class="desc">
        Parent menyisipkan elemen khusus ke dalam <code>#header</code>, default slot (body), dan <code>#footer</code>.
      </p>

      <button @click="showModal = !showModal" class="btn-toggle">
        {{ showModal ? 'Sembunyikan Modal' : 'Tampilkan Modal' }}
      </button>

      <div v-if="showModal" style="margin-top: 1rem; max-width: 480px;">
        <ModalBox>
          <!-- Named Slot: Header -->
          <template #header>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-size: 1.2rem;">🚀</span>
              <strong style="color: #0f172a;">Konfirmasi Deploy Project</strong>
            </div>
          </template>

          <!-- Default Slot -->
          <p>Apakah Anda yakin ingin melakukan deploy versi <strong>v1.0.0</strong> ke server production?</p>

          <!-- Named Slot: Footer -->
          <template #footer>
            <button @click="showModal = false">Batal</button>
            <button class="btn-primary" @click="showModal = false">Ya, Deploy Sekarang</button>
          </template>
        </ModalBox>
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
  background: #fdf4ff;
  color: #a21caf;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: #0f172a; }
.box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 0.5rem 0; color: #334155; }
.desc { color: #64748b; font-size: 0.9rem; margin-bottom: 1rem; }
button {
  padding: 0.4rem 0.8rem;
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
}
button.btn-primary {
  background: #42b883;
  color: white;
  border-color: #42b883;
}
.btn-toggle {
  background: #f1f5f9;
  font-weight: 600;
}
</style>
