import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Logo } from '@/components/svg/Logo';
import { Button } from '@/components/ui';

const NAV_LINKS = [
  { key: 'nav.features', href: '#features' },
  { key: 'nav.demo', href: '#demo' },
  { key: 'nav.pricing', href: '#pricing' },
  { key: 'nav.faq', href: '#faq' },
] as const;

const LANGS = ['ru', 'kz', 'en'] as const;

function scrollToSection(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function Header() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const cycleLang = useCallback(() => {
    const idx = LANGS.indexOf(i18n.language as typeof LANGS[number]);
    const next = LANGS[(idx + 1) % LANGS.length];
    i18n.changeLanguage(next);
    localStorage.setItem('sana-lang', next);
  }, [i18n]);

  const handleNavClick = useCallback((href: string) => {
    scrollToSection(href);
    setMenuOpen(false);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-xl bg-[var(--bg-primary)]/80 shadow-lg shadow-black/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer"
          aria-label="Scroll to top"
        >
          <Logo className="h-7 w-auto" />
        </button>

        {/* Center: Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ key, href }) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => scrollToSection(href)}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {t(key)}
              </button>
            </li>
          ))}
        </ul>

        {/* Right: Lang + CTA + Burger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={cycleLang}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50 transition-colors cursor-pointer"
            aria-label="Switch language"
          >
            {i18n.language.toUpperCase()}
          </button>

          <div className="hidden sm:block">
            <Button asCta size="md" className="!px-4 !py-2 !text-xs">
              {t('nav.waitlist')}
            </Button>
          </div>

          {/* Burger (mobile) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden flex flex-col justify-center gap-1.5 p-2 cursor-pointer"
            aria-label="Open menu"
          >
            <span className="block h-0.5 w-5 rounded bg-[var(--text-primary)]" />
            <span className="block h-0.5 w-5 rounded bg-[var(--text-primary)]" />
            <span className="block h-0.5 w-5 rounded bg-[var(--text-primary)]" />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[var(--bg-primary)]/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          className="absolute top-5 right-5 p-2 cursor-pointer"
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="20" y2="20" />
            <line x1="20" y1="4" x2="4" y2="20" />
          </svg>
        </button>

        <ul className="flex flex-col items-center gap-8">
          {NAV_LINKS.map(({ key, href }) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => handleNavClick(href)}
                className="text-lg font-medium text-[var(--text-primary)] hover:text-primary-400 transition-colors cursor-pointer"
              >
                {t(key)}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={cycleLang}
            className="rounded-lg px-4 py-2 text-sm font-semibold uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50 transition-colors cursor-pointer"
            aria-label="Switch language"
          >
            {i18n.language.toUpperCase()}
          </button>

          <Button asCta size="md">
            {t('nav.waitlist')}
          </Button>
        </div>
      </div>
    </header>
  );
}
