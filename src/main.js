import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import Primevue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

createApp(App).use(Primevue, {
  theme: {
    preset: Aura
  }
}).mount('#app')
