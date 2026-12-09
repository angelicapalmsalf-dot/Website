import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS, ROUTE_PATHS, type Language, type PageRoute } from '../data/business';
import { TRANSLATIONS } from '../data/translations';

interface ServicesPageProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ language, onNavigate }: ServicesPageProps) {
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
            <p className="text-[13px] font-medium text-[#367FA4] mb-3">{t.services.eyebrow}</p>
            <h1 className="text-[2.15rem] sm:text-[2.65rem] lg:text-[2.95rem] font-semibold leading-[1.15] text-[#174C29] mb-5">
              {t.services.title}
            </h1>
            <p className="text-base sm:text-lg leading-[1.7] text-[#39463E]">
              {t.services.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Assisted Living Explanation & Eligibility */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#174C29]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-[1.85rem] sm:text-[2.2rem] font-bold leading-tight text-[#174C29]">
                {t.services.overviewTitle}
              </h2>
              {t.services.overviewParagraphs.map((para, idx) => (
                <p key={idx} className="text-base leading-[1.75] text-[#39463E]">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F5] rounded-[22px] p-7 sm:p-8 border border-[#174C29]/10 space-y-4">
                <h3 className="text-xl font-semibold text-[#174C29]">
                  {t.services.eligibilityTitle}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.7] text-[#1B261F]">
                  {t.services.eligibilityText}
                </p>
                <p className="text-xs leading-relaxed text-[#5B6860] pt-4 border-t border-[#174C29]/12">
                  {t.services.authorizationNotice}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Residential Living & Support Categories — Clean Calm Editorial Cards */}
      <section className="py-16 sm:py-20 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <p className="text-sm font-medium text-[#BA8624]">{t.services.guidanceTitle}</p>
            <h2 className="text-[1.85rem] sm:text-[2.25rem] font-bold leading-tight text-[#174C29]">
              {t.services.categoriesHeading}
            </h2>
            <p className="text-base leading-[1.7] text-[#39463E]">{t.services.guidanceIntro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.categories.map((category) => (
              <article
                key={category.id}
                className="bg-white rounded-[20px] p-7 border border-[#174C29]/10 shadow-[0_12px_30px_-24px_rgba(23,76,41,0.22)] flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <h3 className="text-xl font-semibold text-[#174C29]">{category.title}</h3>
                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[#39463E]">
                    {category.summary}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-[#367FA4] font-medium pt-4 border-t border-[#174C29]/10">
                  {category.confirmationNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inset Rounded Deep Palm Green Callout */}
      <section className="pb-16 sm:pb-20 pt-4 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-[#174C29] text-white p-8 sm:p-11 lg:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-7 shadow-[0_24px_56px_-28px_rgba(23,76,41,0.45)]">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl sm:text-[1.95rem] font-bold text-white">
                {t.services.contactPromptTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#EBF2ED]/85">
                {t.services.contactPromptText}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a href={BUSINESS.phoneHref} className="btn-gold tabular-nums">
                <Phone className="w-4 h-4 text-[#143B21]" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={ROUTE_PATHS.contact}
                onClick={(e) => handleNav(e, 'contact')}
                className="btn-ocean"
              >
                <span>{t.common.contactUs}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
