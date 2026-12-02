import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSmoothScroll } from '../animations/SmoothScroll';
import { useLanguage } from '../../i18n/LanguageContext';

export const Navigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();
  const { lang, isRtl, setLang, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }
    scrollTo(href, { offset: -64 });
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      scrollTo(0, { offset: 0 });
    }
  };

  const formatIndex = (idx: number) => {
    const digits = ['۰۱', '۰۲', '۰۳', '۰۴', '۰۵'];
    return isRtl ? digits[idx] ?? `۰${idx + 1}` : `0${idx + 1}`;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 border-b ${
        scrolled
          ? 'bg-[#F2F1E9]/94 backdrop-blur-md border-[#C9C8BE]'
          : 'bg-[#F2F1E9]/82 backdrop-blur-sm border-[#C9C8BE]/80'
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        {/* Strict 3-zone single-row Top Bar Contract */}
        <div className="flex h-14 lg:h-16 items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand wordmark only */}
          <Link
            to="/"
            onClick={handleBrandClick}
            data-cursor="link"
            className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.06em] text-[#252522] hover:text-[#F04427] transition-colors whitespace-nowrap shrink-0"
          >
            {t.brand.name}
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label={isRtl ? 'ناوبری اصلی' : 'Primary navigation'}
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {t.nav.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                data-cursor="link"
                className="relative py-1 text-[13px] font-medium tracking-[0.02em] text-[#77776F] hover:text-[#252522] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:start-0 after:bottom-0 after:h-px after:w-0 after:bg-[#F04427] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Single primary action + mobile menu toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={isRtl ? 'انتخاب زبان' : 'Language selector'}
              dir="ltr"
              className="inline-flex items-center border border-[#C9C8BE] bg-[#F2F1E9]"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                aria-label={t.nav.switchToEn}
                data-cursor="link"
                className={`px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#252522] text-[#F2F1E9]'
                    : 'text-[#77776F] hover:text-[#252522]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('fa')}
                aria-pressed={lang === 'fa'}
                aria-label={t.nav.switchToFa}
                data-cursor="link"
                style={{ fontFamily: '"Vazirmatn", sans-serif' }}
                className={`px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  lang === 'fa'
                    ? 'bg-[#252522] text-[#F2F1E9]'
                    : 'text-[#77776F] hover:text-[#252522]'
                }`}
              >
                فا
              </button>
            </div>

            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, '#contact')}
              data-cursor="link"
              className="hidden sm:inline-flex items-center justify-center bg-[#252522] px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#F2F1E9] hover:bg-[#F04427] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center border border-[#C9C8BE] text-[#252522] hover:border-[#252522] transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#C9C8BE] bg-[#F2F1E9]">
          <nav
            aria-label={isRtl ? 'منوی موبایل' : 'Mobile navigation'}
            className="mx-auto max-w-[1600px] px-4 py-4 flex flex-col divide-y divide-[#C9C8BE]/70"
          >
            {t.nav.items.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="flex items-center justify-between py-3.5 text-base font-display font-medium text-[#252522] hover:text-[#F04427] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#77776F] tabular-nums">
                  {formatIndex(idx)}
                </span>
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, '#contact')}
                className="flex w-full items-center justify-center bg-[#252522] px-5 py-3 text-xs font-medium tracking-[0.08em] text-[#F2F1E9] hover:bg-[#F04427] transition-colors"
              >
                {t.nav.ctaMobile}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
