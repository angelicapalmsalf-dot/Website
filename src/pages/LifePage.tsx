import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS, ROUTE_PATHS, SITE_IMAGES, type Language, type PageRoute } from '../data/business';
import { TRANSLATIONS } from '../data/translations';
import { ResidentialImage } from '../components/ResidentialImage';

interface LifePageProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
}

export function LifePage({ language, onNavigate }: LifePageProps) {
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
            <p className="text-[13px] font-medium text-[#BA8624] mb-3">{t.life.eyebrow}</p>
            <h1 className="text-[2.15rem] sm:text-[2.65rem] lg:text-[2.95rem] font-semibold leading-[1.15] text-[#174C29] mb-5">
              {t.life.title}
            </h1>
            <p className="text-base sm:text-lg leading-[1.7] text-[#39463E]">{t.life.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Residential Atmosphere Sections — Clean Gallery-Matted Photography */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#174C29]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 lg:space-y-24">
          {t.life.areas.map((area, index) => {
            const hasImage = Boolean(area.imageKey);
            const reverse = index % 2 === 1;

            if (!hasImage) {
              return (
                <article
                  key={area.id}
                  className="bg-[#F3F0E7] rounded-[24px] p-8 sm:p-12 border border-[#174C29]/8 max-w-4xl mx-auto text-center space-y-4"
                >
                  <h2 className="text-[1.8rem] sm:text-[2.15rem] font-bold text-[#174C29]">
                    {area.title}
                  </h2>
                  <p className="text-base sm:text-[17px] leading-[1.75] text-[#39463E]">
                    {area.description}
                  </p>
                  <p className="text-sm font-medium text-[#367FA4] pt-1">{area.detailNote}</p>
                </article>
              );
            }

            return (
              <article
                key={area.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ResidentialImage
                    src={SITE_IMAGES[area.imageKey!]}
                    alt={area.imageAlt ?? area.title}
                    aspectClass="aspect-[4/3]"
                  />
                </div>

                <div className={`lg:col-span-6 space-y-4 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
                  <h2 className="text-[1.85rem] sm:text-[2.2rem] font-bold leading-tight text-[#174C29]">
                    {area.title}
                  </h2>
                  <p className="text-base sm:text-[17px] leading-[1.75] text-[#39463E]">
                    {area.description}
                  </p>
                  <p className="text-sm font-medium text-[#367FA4] pt-2">{area.detailNote}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Inset Rounded Deep Palm Green Callout */}
      <section className="py-16 sm:py-20 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-[#174C29] text-white p-8 sm:p-11 lg:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-7 shadow-[0_24px_56px_-28px_rgba(23,76,41,0.45)]">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl sm:text-[1.95rem] font-bold text-white">
                {t.life.visitCtaTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#EBF2ED]/85">
                {t.life.visitCtaText}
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
