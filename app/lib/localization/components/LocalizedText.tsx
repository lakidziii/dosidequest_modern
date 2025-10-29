import React from 'react'
import { Text, TextProps } from 'react-native'
import { useLocalization, TranslationKeys } from '../index'

interface LocalizedTextProps extends TextProps {
  translationKey: keyof TranslationKeys
  fallback?: string
}

export function LocalizedText({ translationKey, fallback, ...textProps }: LocalizedTextProps) {
  const { t } = useLocalization()
  
  return (
    <Text {...textProps}>
      {t(translationKey) || fallback || translationKey as string}
    </Text>
  )
}

export default LocalizedText