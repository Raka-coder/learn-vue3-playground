# Modul 02: Custom Component `v-model` (`defineModel`)

Pada Vue 3.4+, fitur **`defineModel()`** adalah cara resmi dan paling elegan untuk mengimplementasikan *two-way binding* pada komponen kustom.

## Sebelum Vue 3.4 vs Sekarang:
- **Dulu**: Harus deklarasi `props: ['modelValue']` dan `emit('update:modelValue', val)`.
- **Sekarang (Vue 3.4+)**:
  ```vue
  <script setup>
  const model = defineModel()
  </script>
  <template>
    <input v-model="model" />
  </template>
  ```
