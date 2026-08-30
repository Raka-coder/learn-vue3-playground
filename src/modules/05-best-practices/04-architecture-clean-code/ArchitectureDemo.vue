<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Best Practices #4</span>
      <h3>Production Project Architecture & Clean Code</h3>
    </div>

    <div class="box">
      <h4>Standar Struktur Folder Skala Enterprise</h4>
      <p class="desc">
        Pemisahan tanggung jawab yang jelas antara Presentational Components, State Stores, dan Business Logic (Composables).
      </p>

      <div class="tree-view">
        <pre>
src/
├── 📁 assets/         <span class="comment"># Asset statis, gambar, css global</span>
├── 📁 components/     <span class="comment"># Reusable Dumb / UI Components (Button, Modal)</span>
├── 📁 composables/    <span class="comment"># Reusable Stateful Logic (useAuth, useFetch)</span>
├── 📁 router/         <span class="comment"># Vue Router configuration & routes</span>
├── 📁 stores/         <span class="comment"># Pinia global state management stores</span>
├── 📁 views/          <span class="comment"># Smart Components / Halaman Utama SPA</span>
├── 📁 services/       <span class="comment"># HTTP Client & API abstraction layer</span>
└── 📁 utils/          <span class="comment"># Pure helper functions (formatDate, currency)</span>
        </pre>
      </div>

      <div class="rules-list">
        <h5>💡 Aturan Emas Clean Code di Vue 3:</h5>
        <ul>
          <li><strong>Single Responsibility:</strong> Satu komponen hanya bertanggung jawab atas 1 fungsi UI.</li>
          <li><strong>Extract to Composables:</strong> Jika logika di <code>&lt;script setup&gt;</code> lebih dari 100 baris, pecah ke dalam composable terpisah.</li>
          <li><strong>Strict Props Definition:</strong> Selalu tentukan tipe data dan required/default pada props.</li>
          <li><strong>Scoped CSS:</strong> Selalu tambahkan atribut <code>scoped</code> pada tag <code>&lt;style&gt;</code> untuk mencegah CSS bocor ke komponen lain.</li>
        </ul>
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
.tree-view {
  background: #0f172a;
  color: #38bdf8;
  padding: 1rem;
  border-radius: 6px;
  font-family: monospace;
  font-size: 0.85rem;
  overflow-x: auto;
}
pre { margin: 0; }
.comment { color: #64748b; }
.rules-list {
  margin-top: 1rem;
  background: white;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}
h5 { margin: 0 0 0.5rem 0; color: #0f172a; font-size: 0.9rem; }
ul {
  margin: 0;
  padding-left: 1.25rem;
  font-size: 0.85rem;
  color: #334155;
  line-height: 1.6;
}
</style>
