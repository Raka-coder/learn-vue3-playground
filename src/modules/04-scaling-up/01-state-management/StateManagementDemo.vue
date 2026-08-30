<script setup>
import Button from 'primevue/button'
import Badge from 'primevue/badge'
import Tag from 'primevue/tag'
import LucideIcon from '../../../components/common/LucideIcon.vue'
import { useStore } from './store.js'

const { state, cartCount, cartTotal, addToCart, removeFromCart, clearCart } = useStore()

const catalog = [
  { id: 101, title: 'Kursus Nuxt 3 Fullstack', price: 299000 },
  { id: 102, title: 'Pinia State Architecture Ebook', price: 99000 },
  { id: 103, title: 'Vue Router 4 Deep Dive', price: 149000 }
]
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Scaling Up #1</span>
      <h3>Global State Management (Store Pattern)</h3>
    </div>

    <!-- Top Bar State -->
    <div class="store-bar">
      <div>👤 User: <strong>{{ state.user.name }}</strong></div>
      <div class="cart-summary">
        🛒 Total Item: <Badge :value="cartCount" severity="success" /> | 
        Total Bayar: <strong>Rp {{ cartTotal.toLocaleString('id-ID') }}</strong>
      </div>
    </div>

    <div class="grid">
      <!-- Katalog Produk -->
      <div class="box">
        <h4>Katalog Produk</h4>
        <div v-for="item in catalog" :key="item.id" class="catalog-item">
          <div>
            <strong>{{ item.title }}</strong>
            <div class="price">Rp {{ item.price.toLocaleString('id-ID') }}</div>
          </div>
          <Button 
            label="Keranjang" 
            size="small" 
            severity="success" 
            @click="addToCart(item)" 
          >
            <template #icon><LucideIcon name="Plus" size="14" /></template>
          </Button>
        </div>
      </div>

      <!-- Keranjang Belanja Global -->
      <div class="box">
        <h4>Keranjang Global</h4>
        <div v-if="state.cart.length > 0">
          <ul class="cart-list">
            <li v-for="item in state.cart" :key="item.id">
              <div>
                <span>{{ item.title }}</span>
                <Tag :value="'x' + item.qty" severity="secondary" class="ml-2" />
              </div>
              <Button 
                text 
                rounded 
                severity="danger" 
                size="small"
                @click="removeFromCart(item.id)" 
              >
                <template #icon><LucideIcon name="X" size="14" /></template>
              </Button>
            </li>
          </ul>
          <Button 
            label="Kosongkan Keranjang" 
            severity="danger" 
            :outlined="true" 
            size="small" 
            class="w-full mt-2" 
            @click="clearCart" 
          >
            <template #icon><LucideIcon name="Trash2" size="14" /></template>
          </Button>
        </div>
        <p v-else class="empty">Keranjang belanja kosong.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}
.header { margin-bottom: 1.5rem; }
.badge {
  background: #ede9fe;
  color: #6d28d9;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: var(--text-main); }
.store-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  background: var(--bg-box);
  padding: 0.75rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
}
.cart-summary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.box {
  background: var(--bg-box);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 1rem 0; color: var(--text-main); }
.catalog-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg-card);
  padding: 0.75rem;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  margin-bottom: 0.5rem;
}
.price { font-size: 0.85rem; color: #059669; font-weight: 600; }
.cart-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
}
.cart-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.9rem;
}
.ml-2 { margin-left: 0.5rem; }
.w-full { width: 100% !important; }
.mt-2 { margin-top: 0.5rem; }
.empty { color: var(--text-muted); text-align: center; margin: 1rem 0; }
</style>
