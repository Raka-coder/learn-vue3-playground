import { ref, onMounted, onUnmounted } from 'vue'

// Composable untuk melacak posisi mouse
export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  function update(event) {
    x.value = event.clientX
    y.value = event.clientY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}

// Composable untuk counter reaktif
export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  const inc = () => count.value++
  const dec = () => count.value--
  const reset = () => count.value = initialValue

  return { count, inc, dec, reset }
}
