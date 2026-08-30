# Modul 02: SPA Routing (Vue Router Concepts)

Single Page Application (SPA) memuat halaman web secara dinamis tanpa melakukan *full-page reload* dari server browser.

## Konsep Dasar Vue Router:
1. **Modes**:
   - `createWebHistory()`: URL bersih (`/users/123`), membutuhkan konfigurasi server rewrite.
   - `createWebHashHistory()`: URL dengan tanda hash (`/#/users/123`), cocok untuk static hosting sederhana.
2. **Dynamic Routing**: Rute dengan parameter seperti `/users/:id`.
3. **Navigation Guards (`beforeEach`)**: Mencegah akses ke halaman tertentu jika belum terotentikasi (Auth Check).
