# Modul 04: `<Teleport>` (DOM Portal)

`<Teleport>` memungkinkan kita "memindahkan" (teleportasi) bagian template dari suatu komponen ke lokasi DOM lain di luar hierarki komponen induknya (misalnya langsung ke `<body>` atau `#modal-root`), tanpa merusak relasi komponen Vue.

## Kapan Harus Menggunakan Teleport?
1. **Modal Dialog / Popup**: Menghindari masalah CSS `overflow: hidden` atau `z-index` stacking context dari container induk.
2. **Notification Toasts**: Menampilkan toast fixed di pojok layar secara independen.
3. **Fullscreen Tooltips / Menus**.

## Sintaks:
```vue
<Teleport to="body">
  <div class="modal">Konten Modal</div>
</Teleport>
```
Prop `:disabled="true"` dapat digunakan untuk menonaktifkan teleportasi secara dinamis (misalnya di tampilan mobile).
