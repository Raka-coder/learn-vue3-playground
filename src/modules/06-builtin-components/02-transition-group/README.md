# Modul 02: `<TransitionGroup>` (Animasi List & FLIP Movement)

`<TransitionGroup>` digunakan untuk menganimasikan penambahan, penghapusan, atau pengurutan ulang (*reordering*) elemen-elemen di dalam list (`v-for`).

## Perbedaan dengan `<Transition>`:
1. Merender elemen pembungkus asli ke dalam DOM (default `<span>` atau diubah via prop `tag="ul"`).
2. Memerlukan atribut `:key` yang unik pada setiap elemen anak.
3. Mendukung class CSS `.v-move` yang menggunakan teknik animasi performa tinggi **FLIP** (First, Last, Invert, Play) saat posisi item list bergeser.
