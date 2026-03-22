import { useTranslation } from 'react-i18next';
import { Logo } from '@/components/svg/Logo';

const LINKS = [
  { key: 'footer.telegram', href: 'https://t.me/sana_tracker_bot' },
  { key: 'footer.instagram', href: 'https://instagram.com/sana.kz' },
  { key: 'footer.privacy', href: '/privacy' },
] as const;

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 py-12 flex flex-col items-center gap-8">
        <Logo className="h-7 w-auto" />

        <nav className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          {LINKS.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {t(key)}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[var(--text-secondary)]">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}
