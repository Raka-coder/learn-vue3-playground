<script setup>
import { reactive, toRefs } from 'vue'

// 1. Jebakan Destructuring
const normalReactive = reactive({ val: 100 })
// ❌ Rusak:
let { val: brokenVal } = normalReactive
// ✅ Benar:
const { val: safeVal } = toRefs(normalReactive)

function incrementState() {
  normalReactive.val += 10
}

function mutateBroken() {
  brokenVal += 10 // Tidak akan memicu render Vue
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Best Practices #2</span>
      <h3>Reactivity Pitfalls & Anti-Patterns</h3>
    </div>

    <div class="box">
      <h4>Destructuring Reactive Object Pitfall</h4>
      <p class="desc">
        Melihat perbedaan variabel hasil destructure langsung (putus reaktivitas) vs destructure via <code>toRefs()</code>.
      </p>

      <div class="compare-grid">
        <!-- State Asli -->
        <div class="sub-box">
          <h5>Sumber: <code>normalReactive.val</code></h5>
          <div class="val">{{ normalReactive.val }}</div>
          <button class="btn-primary" @click="incrementState">+10 ke Sumber</button>
        </div>

        <!-- ❌ Destructure Biasa -->
        <div class="sub-box error">
          <h5>❌ Destructure Biasa</h5>
          <div class="val">{{ brokenVal }}</div>
          <button @click="mutateBroken">Mutasi Variabel</button>
          <small>Nilai tidak ikut berubah saat sumber di-update karena bukan ref.</small>
        </div>

        <!-- ✅ toRefs Destructure -->
        <div class="sub-box success">
          <h5>✅ via <code>toRefs()</code></h5>
          <div class="val">{{ safeVal }}</div>
          <button class="btn-success" @click="safeVal += 10">+10 via Safe Ref</button>
          <small>Sinkron 100% dua arah dengan objek sumber.</small>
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
.compare-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.sub-box {
  background: white;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.sub-box.error { border-color: #f87171; background: #fff5f5; }
.sub-box.success { border-color: #4ade80; background: #f0fdf4; }
h5 { margin: 0 0 0.5rem 0; font-size: 0.9rem; }
.val { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.5rem; color: #0f172a; }
button {
  padding: 0.4rem 0.6rem;
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
}
button.btn-primary { background: #3b82f6; color: white; border-color: #3b82f6; }
button.btn-success { background: #10b981; color: white; border-color: #10b981; }
small { font-size: 0.75rem; color: #64748b; }
</style>
