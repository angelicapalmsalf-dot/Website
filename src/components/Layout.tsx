import { type ReactNode, useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { BUSINESS, ROUTE_PATHS, type Language, type PageRoute } from '../data/business';
import { TRANSLATIONS } from '../data/translations';
import { BrandMark } from './BrandMark';

interface LayoutProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

const PRIMARY_NAV_ROUTES: PageRoute[] = ['home', 'about', 'services', 'life', 'contact'];
const LEGAL_NAV_ROUTES: PageRoute[] = ['faq', 'privacy', 'disclaimer', 'accessibility'];

export function Layout({
  language,
  onLanguageChange,
  currentRoute,
  onNavigate,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1B261F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#174C29] focus:text-white focus:text-sm focus:font-medium"
      >
        {t.common.skipToContent}
      </a>

      {/* Clean Architectural Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#174C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[78px] sm:h-[84px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Left: Prominent Unframed Logo */}
          <a
            href={ROUTE_PATHS.home}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex items-center shrink-0 rounded-md"
            aria-label={language === 'en' ? 'Angelica Palms ALF — Home' : 'Angelica Palms ALF — Inicio'}
          >
            <BrandMark variant="header" />
          </a>

          {/* Center: Evenly Distributed Primary Navigation */}
          <nav
            aria-label={language === 'en' ? 'Primary navigation' : 'Navegación principal'}
            className="hidden xl:flex items-center justify-center gap-6 2xl:gap-7"
          >
            {PRIMARY_NAV_ROUTES.map((route) => {
              const active = currentRoute === route;
              return (
                <a
                  key={route}
                  href={ROUTE_PATHS[route]}
                  onClick={(e) => handleLinkClick(e, route)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center h-9 text-[15px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                    active
                      ? 'text-[#174C29] border-[#D9A33B]'
                      : 'text-[#48564D] border-transparent hover:text-[#174C29] hover:border-[#174C29]/25'
                  }`}
                >
                  {t.nav[route]}
                </a>
              );
            })}
          </nav>

          {/* Right: Balanced Language Selector, Phone & Contact CTA */}
          <div className="hidden lg:flex items-center gap-3.5 xl:gap-4 shrink-0">
            <div
              role="group"
              aria-label={t.common.languageToggleAria}
              className="inline-flex items-center rounded-lg bg-[#F4F1E8] p-0.5 border border-[#174C29]/10"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-[#174C29] shadow-xs'
                    : 'text-[#5B6860] hover:text-[#174C29]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('es')}
                aria-pressed={language === 'es'}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'es'
                    ? 'bg-white text-[#174C29] shadow-xs'
                    : 'text-[#5B6860] hover:text-[#174C29]'
                }`}
              >
                Español
              </button>
            </div>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#174C29] hover:text-[#367FA4] whitespace-nowrap shrink-0 tabular-nums transition-colors duration-150"
            >
              <Phone className="w-4 h-4 text-[#D9A33B]" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={ROUTE_PATHS.contact}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#174C29] hover:bg-[#113B20] rounded-xl shadow-[0_6px_16px_-8px_rgba(23,76,41,0.5)] whitespace-nowrap shrink-0 transition-all duration-150"
            >
              {t.common.contactUs}
            </a>

            {/* Tablet menu toggle between lg and xl */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.common.menuClose : t.common.menuOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#174C29]/16 text-[#174C29] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Controls (< lg) */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onLanguageChange(language === 'en' ? 'es' : 'en')}
              aria-label={t.common.languageToggleAria}
              className="px-3 py-2 text-xs font-semibold rounded-lg border border-[#174C29]/16 bg-[#F8F6F0] text-[#174C29] whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer transition-colors hover:bg-[#EBF2ED]"
            >
              {language === 'en' ? 'Español' : 'English'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.common.menuClose : t.common.menuOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#174C29]/16 bg-white text-[#174C29] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#174C29]/10 bg-white shadow-lg">
            <nav
              aria-label={language === 'en' ? 'Mobile navigation' : 'Navegación móvil'}
              className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-1"
            >
              {PRIMARY_NAV_ROUTES.map((route) => {
                const active = currentRoute === route;
                return (
                  <a
                    key={route}
                    href={ROUTE_PATHS[route]}
                    onClick={(e) => handleLinkClick(e, route)}
                    aria-current={active ? 'page' : undefined}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#F4F7F5] text-[#174C29] font-semibold'
                        : 'text-[#1B261F] hover:bg-[#FAF9F5]'
                    }`}
                  >
                    {t.nav[route]}
                  </a>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#174C29]/10 flex flex-col sm:flex-row gap-3">
                <a href={BUSINESS.phoneHref} className="btn-gold tabular-nums">
                  <Phone className="w-4 h-4 text-[#143B21]" aria-hidden="true" />
                  <span>{t.common.callNow}</span>
                </a>
                <a
                  href={ROUTE_PATHS.faq}
                  onClick={(e) => handleLinkClick(e, 'faq')}
                  className="btn-surface"
                >
                  {t.nav.faq}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 pb-16 lg:pb-0">
        {children}
      </main>

      {/* Clean Solid White Editorial Footer */}
      <footer className="bg-white text-[#1B261F] border-t border-[#174C29]/12 pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Identity */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href={ROUTE_PATHS.home}
                onClick={(e) => handleLinkClick(e, 'home')}
                className="inline-flex items-center rounded-md"
                aria-label={language === 'en' ? 'Angelica Palms ALF — Home' : 'Angelica Palms ALF — Inicio'}
              >
                <BrandMark variant="footer" />
              </a>
              <p className="text-sm leading-relaxed text-[#39463E] max-w-sm">
                {t.footer.tagline}
              </p>
              <p className="text-xs font-semibold text-[#8E6214]">
                {t.common.hispanicOwnedBilingual}
              </p>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2">
              <h2 className="text-base font-semibold text-[#174C29] mb-4">
                {t.footer.navigationHeading}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {PRIMARY_NAV_ROUTES.map((route) => (
                  <li key={route}>
                    <a
                      href={ROUTE_PATHS[route]}
                      onClick={(e) => handleLinkClick(e, route)}
                      className="text-[#39463E] hover:text-[#174C29] transition-colors"
                    >
                      {t.nav[route]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & FAQ Links */}
            <div className="lg:col-span-3">
              <h2 className="text-base font-semibold text-[#174C29] mb-4">
                {t.footer.legalHeading}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {LEGAL_NAV_ROUTES.map((route) => (
                  <li key={route}>
                    <a
                      href={ROUTE_PATHS[route]}
                      onClick={(e) => handleLinkClick(e, route)}
                      className="text-[#39463E] hover:text-[#174C29] transition-colors"
                    >
                      {t.nav[route]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Confirmed Business Contact */}
            <div className="lg:col-span-3 space-y-3">
              <h2 className="text-base font-semibold text-[#174C29] mb-4">
                {t.footer.contactHeading}
              </h2>
              <div className="space-y-3 text-sm text-[#39463E]">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-start gap-2.5 font-semibold text-[#174C29] hover:text-[#367FA4] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 mt-0.5 text-[#D9A33B] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.emailHref}
                  className="flex items-start gap-2.5 font-medium text-[#174C29] hover:text-[#367FA4] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-[#367FA4] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.email}</span>
                </a>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-[#39463E] hover:text-[#174C29] transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 text-[#4B9DC6] shrink-0" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1">
                    {BUSINESS.address}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" aria-hidden="true" />
                  </span>
                </a>
                <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5B6860]">
                  <Clock className="w-4 h-4 mt-0.5 text-[#174C29] shrink-0" aria-hidden="true" />
                  <span>{t.footer.hoursLine}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Required Florida ALF License Disclosure & Single Discreet Photo Disclosure */}
          <div className="mt-12 pt-8 border-t border-[#174C29]/12 space-y-2.5">
            <p className="text-sm font-medium text-[#174C29]">{t.footer.licenseDisclosure}</p>
            <p className="text-xs leading-relaxed text-[#5B6860]">{t.footer.photoNotice}</p>
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#5B6860]">
              <p>{t.footer.copyright}</p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`hover:text-[#174C29] cursor-pointer transition-colors ${
                    language === 'en' ? 'text-[#174C29] font-semibold underline underline-offset-4' : ''
                  }`}
                >
                  English
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onLanguageChange('es')}
                  className={`hover:text-[#174C29] cursor-pointer transition-colors ${
                    language === 'es' ? 'text-[#174C29] font-semibold underline underline-offset-4' : ''
                  }`}
                >
                  Español
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#174C29]/12 px-3 py-2">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-xl bg-[#D9A33B] hover:bg-[#C7922D] text-[#143B21] text-sm font-semibold tabular-nums transition-colors"
          >
            <Phone className="w-4 h-4 text-[#143B21] shrink-0" aria-hidden="true" />
            <span className="truncate">{t.common.callUs}</span>
          </a>
          <a
            href={ROUTE_PATHS.contact}
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="inline-flex items-center justify-center min-h-[44px] px-3 py-2 rounded-xl bg-[#174C29] hover:bg-[#113B20] text-white text-sm font-medium transition-colors"
          >
            <span className="truncate">{t.common.contactUs}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
