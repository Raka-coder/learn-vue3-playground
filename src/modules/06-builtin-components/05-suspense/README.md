# Modul 05: `<Suspense>` (Async Dependency Orchestration)

`<Suspense>` adalah komponen bawaan untuk mengoordinasikan dependensi asynchronous (seperti komponen asinkron `defineAsyncComponent` atau komponen dengan `async setup()`).

## Struktur Slot Suspense:
1. `#default`: Komponen asinkron yang akan dirender setelah semua Promise selesai diselesaikan (*resolved*).
2. `#fallback`: Tampilan sementara (skeleton, loading spinner, placeholder) saat dependensi asinkron masih berjalan (*pending*).

```vue
<Suspense>
  <template #default>
    <AsyncUserProfile />
  </template>
  <template #fallback>
    <div class="loading-skeleton">Memuat profil...</div>
  </template>
</Suspense>
```
