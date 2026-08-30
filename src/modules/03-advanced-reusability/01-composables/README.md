# Modul 01: Custom Composables (Reusability)

Dalam Vue 3 Composition API, **Composable** adalah fungsi yang memanfaatkan API reaktivitas Vue untuk mengenkapsulasi dan menggunakan kembali **logika stateful**.

## Aturan Penamaan:
- Selalu diawali dengan `use...` (contoh: `useMouse`, `useFetch`, `useAuth`, `useLocalStorage`).
- Mengembalikan objek berupa `ref` atau fungsi handler.
