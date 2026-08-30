# Modul 03: Security & XSS Prevention

Keamanan antarmuka web sangat penting saat menangani input dari pengguna.

## 1. Interpolasi `{{ }}` adalah Default Aman (Auto-Escaping)
Secara default, kurung kurawal `{{ }}` di Vue melakukan encoding HTML otomatis sehingga tag script tidak dieksekusi.

## 2. Bahaya `v-html` & Cara Mengamankannya
Directive `v-html` merender HTML mentah. Jika konten berasal dari user input (komentar, chat) tanpa sanitasi, website rentan terhadap **Cross-Site Scripting (XSS)**.
- Selalu gunakan library sanitasi seperti **DOMPurify** sebelum memasukkan data ke `v-html`.
