import { createApp } from 'vue'
import App from './App.vue'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhcn from 'element-plus/es/locale/lang/zh-cn'

const app = createApp(App)
app.use(ElementPlus,{locale: zhcn})
app.mount('#app')