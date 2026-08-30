# Modul 02: Template Refs (DOM Access)

Meskipun Vue bekerja secara deklaratif melalui data-driven DOM, terkadang kita tetap butuh mengakses elemen DOM asli (seperti memfokuskan input, membaca ukuran scroll canvas, dsb).

## Cara Menggunakan:
1. Deklarasikan ref dengan nilai awal `null`: `const inputEl = ref(null)`
2. Hubungkan atribut `ref` di HTML: `<input ref="inputEl" />`
3. Akses elemen di `onMounted()`: `inputEl.value.focus()`
