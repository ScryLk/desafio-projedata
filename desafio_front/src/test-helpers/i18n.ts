import { createI18n } from 'vue-i18n'
import ptBR from '../i18n/locales/pt-BR.json'
import en from '../i18n/locales/en.json'

export function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'pt-BR',
    fallbackLocale: 'pt-BR',
    messages: {
      'pt-BR': ptBR,
      en: en,
    },
  })
}
