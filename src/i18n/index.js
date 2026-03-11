const LOCALE_KEY = 'tasklist-locale'

export function getSavedLocale() {
    try {
        const saved = localStorage.getItem(LOCALE_KEY)
        if(saved === 'en' || saved === 'uz') {
            return saved
        }
    }catch(_){}
    return 'uz'
}

export function setSavedLocale(lang){
    try {
        localStorage.setItem(LOCALE_KEY, lang)
    }catch(_){}
}