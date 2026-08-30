# Modul 01: Props & Emits (Components In-Depth)

## 1. `defineProps()`
Parent mengirim data ke Child. Props bersifat **Read-Only** (Immutable).
- Validasi tipe: `type: String | Number | Boolean | Array | Object`
- Nilai bawaan: `default: () => defaultValue`
- Wajib diisi: `required: true`

## 2. `defineEmits()`
Child memicu event kustom untuk memberi tahu Parent saat terjadi aksi.
- Deklarasi event: `const emit = defineEmits(['update-score', 'delete'])`
- Memicu event: `emit('update-score', payload)`
