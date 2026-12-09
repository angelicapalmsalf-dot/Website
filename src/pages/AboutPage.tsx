import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS, ROUTE_PATHS, SITE_IMAGES, type Language, type PageRoute } from '../data/business';
import { TRANSLATIONS } from '../data/translations';
import { ResidentialImage } from '../components/ResidentialImage';

interface AboutPageProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ language, onNavigate }: AboutPageProps) {
  const t = TRANSLATIONS[language];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="bg-[#FAF9F5]">
      {/* Architectural Editorial Header */}
      <section className="pt-14 pb-12 sm:pt-18 sm:pb-16 border-b border-[#174C29]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#BA8624] mb-3">{t.about.eyebrow}</p>
            <h1 className="text-[2.15rem] sm:text-[2.65rem] lg:text-[2.95rem] font-semibold leading-[1.15] text-[#174C29] mb-5">
              {t.about.title}
            </h1>
            <p className="text-base sm:text-lg leading-[1.7] text-[#39463E]">{t.about.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Identity & Courtyard Photograph */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#174C29]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-[1.85rem] sm:text-[2.2rem] font-bold leading-tight text-[#174C29]">
                {t.about.identityTitle}
              </h2>
              {t.about.identityParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-[1.75] text-[#39463E]">
                  {paragraph}
                </p>
              ))}
              <p className="text-sm font-medium text-[#367FA4] pt-2">
                {BUSINESS.name} · {BUSINESS.address} · {t.common.hispanicOwnedBilingual}
              </p>
            </div>

            <div className="lg:col-span-6">
              <ResidentialImage
                src={SITE_IMAGES.patioCourtyard}
                alt={t.about.imageAlt}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Philosophy — Clean Architectural Typographic Grid */}
      <section className="py-16 sm:py-20 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#367FA4] mb-2.5">{t.about.valuesEyebrow}</p>
            <h2 className="text-[1.85rem] sm:text-[2.25rem] font-bold leading-tight text-[#174C29]">
              {t.about.valuesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-[#174C29]/12 pt-10">
            {t.about.values.map((value) => (
              <article key={value.number} className="space-y-2.5">
                <h3 className="text-xl font-semibold text-[#174C29]">{value.title}</h3>
                <p className="text-[15px] leading-[1.7] text-[#39463E]">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Word of Welcome — Soft Linen Band */}
      <section className="py-16 sm:py-20 bg-[#F3F0E7] border-y border-[#174C29]/8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-xs font-semibold text-[#BA8624]">{t.about.ownerNoteEyebrow}</p>
          <h2 className="text-[1.85rem] sm:text-[2.25rem] font-bold text-[#174C29]">
            {t.about.ownerNoteTitle}
          </h2>
          <p className="font-serif italic text-lg sm:text-[1.3rem] leading-[1.7] text-[#1B261F]">
            “{t.about.ownerNoteBody}”
          </p>
          <p className="text-sm font-medium text-[#367FA4] pt-1">{t.about.ownerNoteSubtext}</p>
        </div>
      </section>

      {/* Inset Rounded Deep Palm Green Callout */}
      <section className="py-16 sm:py-20 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-[#174C29] text-white p-8 sm:p-11 lg:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-7 shadow-[0_24px_56px_-28px_rgba(23,76,41,0.45)]">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl sm:text-[1.95rem] font-bold text-white">
                {t.about.ctaTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#EBF2ED]/85">
                {t.about.ctaText}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={ROUTE_PATHS.contact}
                onClick={(e) => handleNav(e, 'contact')}
                className="btn-gold"
              >
                <span>{t.common.contactUs}</span>
                <ArrowRight className="w-4 h-4 text-[#143B21]" aria-hidden="true" />
              </a>
              <a href={BUSINESS.phoneHref} className="btn-ocean tabular-nums">
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
