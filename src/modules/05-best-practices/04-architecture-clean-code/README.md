# Modul 04: Project Architecture & Clean Code

Standar struktur direktori pada aplikasi Vue 3 skala produksi:

```text
src/
├── assets/          # File statis (gambar, font, css global)
├── components/      # Komponen presentational (Button, Modal, Card)
│   └── common/
├── composables/     # Logika reaktif pakai ulang (useAuth, useFetch)
├── router/          # Konfigurasi Vue Router
├── stores/          # Pinia stores (userStore, cartStore)
├── views/           # Komponen halaman penuh (HomeView, DashboardView)
├── services/        # Client HTTP API (Axios instance, api endpoints)
├── types/           # TypeScript interfaces/types (jika menggunakan TS)
└── utils/           # Helper murni non-reaktif (formatDate, currency)
```
