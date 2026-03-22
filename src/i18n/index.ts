import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ru from './locales/ru.json';
import kz from './locales/kz.json';
import en from './locales/en.json';

const savedLang = typeof window !== 'undefined' ? localStorage.getItem('sana-lang') : null;
const browserLang = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) : 'ru';
const supportedLangs = ['ru', 'kz', 'en'];
const detectedLang = savedLang ?? (supportedLangs.includes(browserLang) ? browserLang : 'ru');

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    kz: { translation: kz },
    en: { translation: en },
  },
  lng: detectedLang,
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
});

export default i18n;
