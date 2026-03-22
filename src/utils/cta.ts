import i18n from '@/i18n';

const CTA_TEXTS: Record<string, string> = {
  ru: 'хочу в trial waitlist',
  kz: 'trial waitlist қалаймын',
  en: 'I want to join trial waitlist',
};

export function getCtaLink(): string {
  const lang = i18n.language || 'ru';
  const text = encodeURIComponent(CTA_TEXTS[lang] || CTA_TEXTS.ru);
  return `https://t.me/iagadilov?text=${text}`;
}
