import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './app/providers/router'
import { useSessionStore } from './entities/session'
import { useCompanyStore } from './entities/company'

// Naive UI
import naive from 'naive-ui'

// Глобальные стили
import './app/styles/index.scss'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)
app.use(router)
app.use(naive)

// Инициализация stores из localStorage
const sessionStore = useSessionStore()
const companyStore = useCompanyStore()
sessionStore.initFromStorage()
companyStore.initFromStorage()

app.mount('#app')
