# Modul 01: Global State Management (Store Pattern)

Ketika aplikasi semakin besar, berbagi state melalui props dan emits antar puluhan komponen yang terpisah menjadi rumit. Di sinilah **State Management** dibutuhkan.

## Arsitektur Store Terpusat (Pinia / Vue Store Pattern):
1. **State**: Data reaktif pusat (`reactive()`).
2. **Getters**: Nilai turunan dari state (`computed()`).
3. **Actions**: Fungsi untuk mengubah state atau memanggil API.

```
[ Komponen A ] ──( Action: addToCart )──► [ Central Store ]
                                                 │
[ Komponen B ] ◄───( Reactive State )────────────┘
```
