import { createApp } from 'vue'
import App from './App.vue'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import elementUzLocale from 'element-plus/es/locale/lang/uz-uz'
import elementEnLocale from 'element-plus/es/locale/lang/en'

// import the locale
import {createI18n} from 'vue-i18n'
import {getSavedLocale} from './i18n'
import en from './i18n/locales/en.json'
import uz from './i18n/locales/uz.json'

const savedLocale = getSavedLocale()

const i18n = createI18n({
    legacy: false,
    locale: savedLocale,
    fallbackLocale: 'en',
    messages: {
        en,
        uz
    }
})

const elementLocales = {
    en: elementEnLocale,
    uz: elementUzLocale
}

const app = createApp(App)
app.use(ElementPlus, { locale: elementLocales[savedLocale] })
app.use(i18n)
app.mount('#app')