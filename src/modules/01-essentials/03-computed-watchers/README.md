# Modul 03: Computed Properties & Watchers

## 1. `computed()`
- Mengembalikan nilai hasil kalkulasi.
- Memiliki caching otomatis (hanya dihitung ulang jika nilai dependensinya berubah).

## 2. `watch()` vs `watchEffect()`
- **`watch(source, callback)`**: Mengamati variabel spesifik. Memberikan akses ke nilai lama (`oldVal`) dan nilai baru (`newVal`). Berjalan secara *lazy* (hanya berjalan saat nilai berubah).
- **`watchEffect(callback)`**: Otomatis melacak semua variabel reaktif di dalam callback dan langsung dieksekusi pertama kali secara *eager*.
