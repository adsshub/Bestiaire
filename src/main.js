import './main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './routers/index.js'
import App from './App.vue'

createApp(App).use(createPinia()).use(router).mount('#app')