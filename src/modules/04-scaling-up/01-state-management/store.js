import { reactive, computed } from 'vue'

// Pola Reactive Store Singleton (State Management Pattern ala Pinia)
const state = reactive({
  cart: [
    { id: 1, title: 'Buku Panduan Vue 3', price: 150000, qty: 1 }
  ],
  user: {
    name: 'Raka Restu',
    isLoggedIn: true
  }
})

export const useStore = () => {
  // Getters (Computed derived state)
  const cartCount = computed(() => {
    return state.cart.reduce((total, item) => total + item.qty, 0)
  })

  const cartTotal = computed(() => {
    return state.cart.reduce((total, item) => total + (item.price * item.qty), 0)
  })

  // Actions (Fungsi pengubah state)
  const addToCart = (product) => {
    const existing = state.cart.find(item => item.id === product.id)
    if (existing) {
      existing.qty++
    } else {
      state.cart.push({ ...product, qty: 1 })
    }
  }

  const removeFromCart = (id) => {
    state.cart = state.cart.filter(item => item.id !== id)
  }

  const clearCart = () => {
    state.cart = []
  }

  return {
    state,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    clearCart
  }
}
