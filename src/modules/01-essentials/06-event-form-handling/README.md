# Modul 06: Event & Form Handling

## 1. Event Handling & Modifiers
Vue menyediakan event modifier untuk menyederhanakan kode DOM:
- `@click.stop` : `event.stopPropagation()`
- `@submit.prevent` : `event.preventDefault()`
- `@keyup.enter` : Hanya bereaksi saat tombol Enter ditekan.
- `@click.once` : Hanya dipicu 1 kali.

## 2. Form Input Modifiers
- `v-model.trim` : Otomatis menghapus whitespace di awal & akhir.
- `v-model.number` : Otomatis mengonversi input string menjadi number.
- `v-model.lazy` : Mengupdate data pada event `change` (saat blur) alih-alih `input`.
