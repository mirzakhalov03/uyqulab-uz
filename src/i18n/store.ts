import { create } from 'zustand'

export type Lang = 'uz' | 'ru'

const KEY = 'uyqulab-lang'

function initialLang(): Lang {
  if (typeof localStorage === 'undefined') return 'uz'
  return localStorage.getItem(KEY) === 'ru' ? 'ru' : 'uz'
}

type LangState = {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const useLang = create<LangState>((set) => ({
  lang: initialLang(),
  setLang: (lang) => {
    localStorage.setItem(KEY, lang)
    document.documentElement.lang = lang
    set({ lang })
  },
}))

// Keep <html lang> in sync on first load.
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang()
}
