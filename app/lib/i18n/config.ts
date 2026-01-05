import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import textEn from '../../locales/en/text.json';
import textFr from '../../locales/fr/text.json';

export const supportedLanguages = ['en', 'fr'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultLanguage: SupportedLanguage = 'fr';

const resources = {
  fr: {
    text: textFr,
  },
  en: {
    text: textEn,
  },
};

let isInitialized = false;

export function initI18n(language: string = defaultLanguage) {
  if (!isInitialized) {
    i18next.use(initReactI18next).init({
      lng: language,
      fallbackLng: defaultLanguage,
      supportedLngs: supportedLanguages,
      defaultNS: 'text',
      ns: ['text'],
      resources,
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    });
    isInitialized = true;
  } else if (i18next.language !== language) {
    i18next.changeLanguage(language);
  }

  return i18next;
}
