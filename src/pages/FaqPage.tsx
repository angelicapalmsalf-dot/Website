import { useState } from 'react';
import { ChevronDown, Phone, ArrowRight } from 'lucide-react';
import { BUSINESS, ROUTE_PATHS, type Language, type PageRoute } from '../data/business';
import { TRANSLATIONS } from '../data/translations';

interface FaqPageProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
}

export function FaqPage({ language, onNavigate }: FaqPageProps) {
  const t = TRANSLATIONS[language];
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="bg-[#FAF9F5]">
      <section className="pt-14 pb-12 sm:pt-18 sm:pb-16 border-b border-[#174C29]/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] font-medium text-[#367FA4] mb-3">{t.faq.eyebrow}</p>
          <h1 className="text-[2.15rem] sm:text-[2.65rem] lg:text-[2.95rem] font-semibold leading-[1.15] text-[#174C29] mb-5">
            {t.faq.title}
          </h1>
          <p className="text-base sm:text-lg leading-[1.7] text-[#39463E] mb-6">{t.faq.subtitle}</p>
          <p className="text-sm leading-relaxed text-[#39463E] pt-5 border-t border-[#174C29]/10">
            {t.faq.generalNote}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white border-b border-[#174C29]/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-[#174C29]/12 divide-y divide-[#174C29]/12">
            {t.faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 text-left flex items-center justify-between gap-4 group cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-[1.2rem] font-semibold text-[#174C29] group-hover:text-[#367FA4] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#367FA4] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#174C29]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-[15px] sm:text-base leading-[1.75] text-[#39463E]">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF9F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-[#174C29] text-white p-8 sm:p-11 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-[0_24px_56px_-28px_rgba(23,76,41,0.45)]">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-[1.85rem] font-bold text-white">
                {t.faq.stillHaveQuestionsTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#EBF2ED]/85">
                {t.faq.stillHaveQuestionsText}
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
