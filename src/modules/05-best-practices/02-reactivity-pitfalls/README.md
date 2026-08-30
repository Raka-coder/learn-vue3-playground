# Modul 02: Reactivity Pitfalls (Jebakan Umum)

Meskipun sistem reaktivitas Vue 3 sangat intuitif, ada beberapa kesalahan umum yang sering membingungkan developer:

## 1. Kehilangan Reaktivitas saat Destructuring `reactive()`
- ❌ **SALAH**: `const { count } = reactive({ count: 0 })` (Hubungan reaktivitas putus).
- ✅ **BENAR**: `const { count } = toRefs(reactiveState)` atau gunakan `ref()`.

## 2. Mengganti Keseluruhan Objek `reactive()`
- ❌ **SALAH**: `let state = reactive({ a: 1 }); state = { a: 2 }` (Proxy referensi lama terbuang).
- ✅ **BENAR**: `Object.assign(state, { a: 2 })` atau gunakan `ref()` dan ganti `state.value = { a: 2 }`.
