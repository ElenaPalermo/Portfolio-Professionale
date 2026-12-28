import { useEffect, useState } from 'react'
import { LanguageContext, languages } from './languages.js'

const STORAGE_KEY = 'language'

// По умолчанию английский; выбор посетителя запоминается в браузере
function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return Object.hasOwn(languages, saved) ? saved : 'en'
  } catch {
    return 'en' // localStorage может быть запрещён настройками браузера
  }
}

/** Хранит выбранный язык и раздаёт тексты всем компонентам внутри. */
function LanguageProvider({ children }) {
  // Передаём саму функцию: React вызовет её только при первой отрисовке
  const [language, setLanguage] = useState(getInitialLanguage)
  const content = languages[language]

  useEffect(() => {
    // lang нужен скринридерам и переводчикам браузера
    document.documentElement.lang = language
    document.title = `${content.profile.name} — ${content.profile.role}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.seo.description)
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // не получилось запомнить — сайт всё равно работает
    }
  }, [language, content])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider
