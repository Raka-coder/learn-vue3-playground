# Modul 04: Custom Directives

Custom Directives memungkinkan manipulasi DOM tingkat rendah secara reusable.

## Aturan Penamaan di `<script setup>`:
Setiap variabel yang diawali dengan huruf kecil `v` diikuti huruf besar (camelCase) dapat langsung digunakan sebagai directive di template:
- `const vHighlight = { ... }` ➔ Digunakan dengan `v-highlight`
- `const vFocus = { mounted: (el) => el.focus() }` ➔ Digunakan dengan `v-focus`
