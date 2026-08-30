# Modul 01: Performance Optimization

## 1. `shallowRef()` vs `ref()`
- `ref()`: Melakukan deep reactivity ke semua properti bersarang (bisa berat untuk dataset ribuan objek).
- `shallowRef()`: Hanya melacak perubahan `.value` utama. Sangat efisien untuk data besar dari API eksternal yang tidak butuh deep watching.

## 2. Directives Optimasi Template
- **`v-once`**: Merender elemen/komponen hanya satu kali dan mengabaikan semua update reaktif berikutnya.
- **`v-memo="[dep1, dep2]"`**: Me-memoize sub-tree template; hanya di-render ulang jika nilai dalam array dependensi berubah.
