# Modul 04: Async Components & `<Suspense>`

Untuk aplikasi berskala besar, memuat seluruh kode sekaligus dapat memperlambat waktu muat awal (*initial load*).

## Solusi:
1. **`defineAsyncComponent`**: Memuat komponen hanya ketika dibutuhkan (*lazy load/code splitting*).
2. **`<Suspense>`**: Fitur bawaan Vue untuk mengkoordinasikan dependensi asynchronous di dalam pohon komponen, menampilkan *fallback loading UI* secara otomatis.
