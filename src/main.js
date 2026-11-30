import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { revealDirective } from './composables/useReveal'
import { initTheme } from './composables/useTheme'

import './styles/tokens.css'
import './styles/base.css'
import './styles/utilities.css'

initTheme()

createApp(App).use(router).directive('reveal', revealDirective).mount('#app')
