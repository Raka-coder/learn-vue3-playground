# Modul 01: `<Transition>` (Animasi Elemen Tunggal)

Komponen bawaan `<Transition>` di Vue menerapkan animasi transisi CSS secara otomatis saat elemen masuk (*enter*) atau keluar (*leave*) dari DOM (misalnya via `v-if` atau `v-show`).

## 6 Kelas Transisi CSS Otomatis:
1. `v-enter-from` ➔ Kondisi awal sebelum elemen masuk.
2. `v-enter-active` ➔ Durasi & easing transisi masuk.
3. `v-enter-to` ➔ Kondisi akhir saat elemen selesai masuk.
4. `v-leave-from` ➔ Kondisi awal sebelum elemen keluar.
5. `v-leave-active` ➔ Durasi & easing transisi keluar.
6. `v-leave-to` ➔ Kondisi akhir saat elemen selesai dihapus dari DOM.

Jika diberikan atribut `name="fade"`, nama kelas akan menjadi `.fade-enter-active`, `.fade-leave-to`, dst.
