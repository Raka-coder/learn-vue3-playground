# Modul 01: Reaktivitas (`ref`, `reactive`, `toRefs`)

Reaktivitas adalah inti dari Vue 3. Ketika data reaktif dimodifikasi, UI secara otomatis diperbarui.

## 1. `ref()` vs `reactive()`
- **`ref(val)`**: Menerima data primitif (string, number, boolean) maupun objek.
  - Akses di `<script>`: Menggunakan `.value` (`count.value++`).
  - Akses di `<template>`: Langsung dipanggil (`{{ count }}`).
- **`reactive(obj)`**: Khusus menerima Objek / Array. Tidak butuh `.value`.

## 2. `toRefs()` / `toRef()`
Ketika melakukan *destructuring* pada objek `reactive()`, sifat reaktivitasnya akan hilang jika tidak dibungkus dengan `toRefs()`.

```javascript
import { reactive, toRefs } from 'vue'

const state = reactive({ name: 'Raka', age: 24 })
// Destructuring tanpa kehilangan reaktivitas:
const { name, age } = toRefs(state)
```
