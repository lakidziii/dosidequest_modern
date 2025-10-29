import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

// Podporované jazyky
export type SupportedLanguage = 'cs' | 'sk' | 'en' | 'pl' | 'de' | 'es' | 'fr' | 'ru' | 'it'

// Metadata jazyků
export const LANGUAGES = {
  cs: { name: 'Čeština', flag: '🇨🇿', nativeName: 'Čeština' },
  sk: { name: 'Slovenčina', flag: '🇸🇰', nativeName: 'Slovenčina' },
  en: { name: 'English', flag: '🇺🇸', nativeName: 'English' },
  pl: { name: 'Polski', flag: '🇵🇱', nativeName: 'Polski' },
  de: { name: 'Deutsch', flag: '🇩🇪', nativeName: 'Deutsch' },
  es: { name: 'Español', flag: '🇪🇸', nativeName: 'Español' },
  fr: { name: 'Français', flag: '🇫🇷', nativeName: 'Français' },
  ru: { name: 'Русский', flag: '🇷🇺', nativeName: 'Русский' },
  it: { name: 'Italiano', flag: '🇮🇹', nativeName: 'Italiano' }
} as const

// Import všech překladů
import { cs } from './translations/cs'
import { sk } from './translations/sk'
import { en } from './translations/en'
import { pl } from './translations/pl'
import { de } from './translations/de'
import { es } from './translations/es'
import { fr } from './translations/fr'
import { ru } from './translations/ru'
import { it } from './translations/it'

// Všechny překlady
const allTranslations = {
  cs: cs,
  sk: sk,
  en: en,
  pl: pl,
  de: de,
  es: es,
  fr: fr,
  ru: ru,
  it: it
}

// Typ pro překlady (odvozený z českých překladů)
export type TranslationKeys = typeof cs

// Context pro lokalizaci
interface LocalizationContextType {
  language: SupportedLanguage
  setLanguage: (lang: SupportedLanguage) => Promise<void>
  t: (key: keyof TranslationKeys) => string
  isLoading: boolean
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined)

// Provider komponenta
interface LocalizationProviderProps {
  children: ReactNode
  defaultLanguage?: SupportedLanguage
}

export function LocalizationProvider({ children, defaultLanguage = 'cs' }: LocalizationProviderProps) {
  const [language, setCurrentLanguage] = useState<SupportedLanguage>(defaultLanguage)
  const [isLoading, setIsLoading] = useState(true)

  // Načtení uloženého jazyka při startu
  useEffect(() => {
    loadSavedLanguage()
  }, [])

  const loadSavedLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('selectedLanguage')
      if (savedLanguage && savedLanguage in LANGUAGES) {
        setCurrentLanguage(savedLanguage as SupportedLanguage)
      }
    } catch (error) {
      console.error('Chyba při načítání jazyka:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const setLanguage = async (newLanguage: SupportedLanguage) => {
    try {
      await AsyncStorage.setItem('selectedLanguage', newLanguage)
      setCurrentLanguage(newLanguage)
    } catch (error) {
      console.error('Chyba při ukládání jazyka:', error)
    }
  }

  // Funkce pro překlad
  const t = (key: keyof TranslationKeys): string => {
    const translations = allTranslations[language]
    return translations[key] || allTranslations.cs[key] || key as string
  }

  return (
    <LocalizationContext.Provider value={{ language, setLanguage, t, isLoading }}>
      {children}
    </LocalizationContext.Provider>
  )
}

// Hook pro použití lokalizace
export function useLocalization() {
  const context = useContext(LocalizationContext)
  if (!context) {
    throw new Error('useLocalization musí být použit uvnitř LocalizationProvider')
  }
  return context
}

// Utility funkce
export function getLanguageInfo(lang: SupportedLanguage) {
  return LANGUAGES[lang]
}

export function getAllLanguages() {
  return Object.entries(LANGUAGES).map(([code, info]) => ({
    code: code as SupportedLanguage,
    ...info
  }))
}