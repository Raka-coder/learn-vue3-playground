# Modul 03: API Data Fetching & Async Handling

Mengambil data dari REST API atau GraphQL di aplikasi modern memerlukan pengelolaan state async secara menyeluruh.

## 4 State Wajib dalam Data Fetching:
1. **Idle / Initial**: Kondisi sebelum request dimulai.
2. **Loading**: Menampilkan skeleton atau spinner loading saat request sedang berlangsung.
3. **Success**: Menampilkan data hasil response ke UI.
4. **Error**: Menampilkan pesan error bersahabat dengan tombol **Retry** jika network gagal.
