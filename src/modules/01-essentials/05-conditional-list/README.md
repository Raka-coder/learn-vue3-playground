# Modul 05: Conditional & List Rendering

## 1. Conditional Rendering
- `v-if`, `v-else-if`, `v-else`: Elemen benar-benar dihapus/dibuat di DOM (*lazy*).
- `v-show`: Elemen selalu ada di DOM, visibilitas diatur melalui CSS `display: none`. Gunakan jika elemen sangat sering berganti tampilan (toggle cepat).

## 2. List Rendering (`v-for`)
- Looping array: `v-for="(item, index) in items" :key="item.id"`
- Looping object: `v-for="(value, key) in userObject" :key="key"`
- **PENTING**: Selalu berikan `:key` yang unik dan stabil.
