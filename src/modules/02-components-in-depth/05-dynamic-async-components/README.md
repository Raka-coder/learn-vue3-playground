# Modul 05: Dynamic Components & `<KeepAlive>`

## 1. Dynamic Component: `<component :is="...">`
Merender komponen secara dinamis berdasarkan variabel string atau objek komponen.

## 2. `<KeepAlive>`
Secara default, saat komponen dinamis berganti, komponen lama akan dihancurkan (`unmounted`) dan state input di dalamnya hilang.
Membungkus komponen dengan `<KeepAlive>` akan **menyimpan instance komponen dalam cache**, sehingga state/input pengguna tidak ter-reset saat berpindah tab!
