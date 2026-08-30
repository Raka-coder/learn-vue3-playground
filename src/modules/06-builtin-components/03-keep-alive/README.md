# Modul 03: `<KeepAlive>` (Instance Caching)

`<KeepAlive>` adalah komponen built-in yang menyimpan instance komponen dinamis ke dalam cache memori alih-alih menghancurkannya (*unmount*) saat berganti tampilan.

## Fitur Utama & Lifecycle Tambahan:
- **`include` / `exclude`**: Menyaring komponen mana saja yang boleh dicache berdasarkan nama komponen.
- **`max`**: Membatasi jumlah instance maksimum yang dicache (menggunakan algoritma LRU - Least Recently Used).
- **Lifecycle Khusus**:
  - `onActivated()`: Dipanggil saat komponen yang dicache kembali ditampilkan ke layar.
  - `onDeactivated()`: Dipanggil saat komponen yang dicache disembunyikan/ditinggalkan.
