import { useEffect, useState, useCallback } from 'react';
import {
  pathToRoute,
  ROUTE_PATHS,
  type Language,
  type PageRoute,
} from './data/business';
import { TRANSLATIONS } from './data/translations';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { LifePage } from './pages/LifePage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import {
  PrivacyPolicyPage,
  DisclaimerPage,
  AccessibilityPage,
} from './pages/LegalPages';

const LANG_STORAGE_KEY = 'angelica_palms_lang';

function getInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'es' || paramLang === 'en') return paramLang;

    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch {
    // Ignore storage access restrictions
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    pathToRoute(window.location.pathname)
  );

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute) => {
    setCurrentRoute(nextRoute);
    const targetPath = ROUTE_PATHS[nextRoute];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route: nextRoute }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(pathToRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync HTML lang, document title, meta description, OpenGraph, and canonical link
  useEffect(() => {
    const pageMeta = TRANSLATIONS[language].meta[currentRoute];
    document.documentElement.lang = language;
    document.title = pageMeta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', pageMeta.description);
    setMeta('meta[property="og:title"]', pageMeta.title);
    setMeta('meta[property="og:description"]', pageMeta.description);
    setMeta('meta[name="twitter:title"]', pageMeta.title);
    setMeta('meta[name="twitter:description"]', pageMeta.description);

    const canonicalUrl = window.location.origin + ROUTE_PATHS[currentRoute];
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [language, currentRoute]);

  const renderPage = () => {
    switch (currentRoute) {
      case 'home':
        return <HomePage language={language} onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage language={language} onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage language={language} onNavigate={handleNavigate} />;
      case 'life':
        return <LifePage language={language} onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage language={language} />;
      case 'faq':
        return <FaqPage language={language} onNavigate={handleNavigate} />;
      case 'privacy':
        return <PrivacyPolicyPage language={language} />;
      case 'disclaimer':
        return <DisclaimerPage language={language} />;
      case 'accessibility':
        return <AccessibilityPage language={language} />;
      default:
        return <HomePage language={language} onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      language={language}
      onLanguageChange={handleLanguageChange}
      currentRoute={currentRoute}
      onNavigate={handleNavigate}
    >
      {renderPage()}
    </Layout>
  );
}
