import { createContext, useContext } from 'react'
import * as en from '../data/en/index.js'
import * as it from '../data/it/index.js'

// Чтобы добавить язык: создайте data/<код>/index.js и впишите его сюда
export const languages = { en, it }

// Context — способ передать значение всем компонентам, минуя props
export const LanguageContext = createContext(null)

// Хук для компонентов: { language, setLanguage, content }
export function useLanguage() {
  return useContext(LanguageContext)
}
