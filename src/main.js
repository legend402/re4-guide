import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// Import Vue Flow styles
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'

createApp(App).use(router).mount('#app')
