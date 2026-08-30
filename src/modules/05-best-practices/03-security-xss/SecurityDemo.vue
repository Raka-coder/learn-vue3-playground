<script setup>
import { ref, computed } from 'vue'

const userInput = ref('<img src="invalid-link" onerror="alert(\'XSS Vulnerability Triggered!\')" /> <b>Teks Tebal User</b>')

// Simulasi Sanitasi Sederhana (Membersihkan tag script / event handler berbahaya)
const sanitizedHtml = computed(() => {
  return userInput.value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '') // Hapus event listener inline
})
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Best Practices #3</span>
      <h3>Security & XSS Prevention (<code>v-html</code> Safety)</h3>
    </div>

    <div class="box">
      <h4>Penanganan Konten HTML Berbahaya</h4>
      <p class="desc">
        Kurung kurawal <code>v-text / kurung kurawal</code> selalu aman karena meng-escape HTML. Gunakan sanitasi jika wajib merender <code>v-html</code>.
      </p>

      <label>Input Pengguna (Simulasi Payload XSS):</label>
      <textarea v-model="userInput" rows="2" class="input-area"></textarea>

      <div class="grid" style="margin-top: 1rem;">
        <!-- Safe Default -->
        <div class="preview-box">
          <h5>1. Default Interpolation (Aman)</h5>
          <div class="box-content">{{ userInput }}</div>
          <small>Tag HTML diubah menjadi string teks biasa (auto-escaped).</small>
        </div>

        <!-- Sanitized v-html -->
        <div class="preview-box">
          <h5>2. Sanitized <code>v-html</code> (Aman & Terformat)</h5>
          <div class="box-content" v-html="sanitizedHtml"></div>
          <small>Event handler berbahaya berhasil dibersihkan sebelum render.</small>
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
  background: #fef2f2;
  color: #b91c1c;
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
.desc { font-size: 0.85rem; color: #64748b; margin-bottom: 1rem; }
.input-area {
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-family: monospace;
  font-size: 0.85rem;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}
.preview-box {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 0.75rem;
}
h5 { margin: 0 0 0.5rem 0; font-size: 0.85rem; }
.box-content {
  background: #f1f5f9;
  padding: 0.5rem;
  border-radius: 4px;
  min-height: 40px;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
}
small { font-size: 0.75rem; color: #64748b; }
</style>
