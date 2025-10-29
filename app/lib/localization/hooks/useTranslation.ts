import { useLocalization } from '../index'

export function useTranslation() {
  const { t, language, setLanguage, isLoading } = useLocalization()
  
  return {
    t,
    language,
    setLanguage,
    isLoading,
    // Utility funkce pro formátování
    formatText: (key: Parameters<typeof t>[0], params?: Record<string, string | number>) => {
      let text = t(key)
      
      if (params) {
        Object.entries(params).forEach(([param, value]) => {
          text = text.replace(`{${param}}`, String(value))
        })
      }
      
      return text
    }
  }
}