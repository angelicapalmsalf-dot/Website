import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight, ArrowUpRight, ChevronDown, Check } from 'lucide-react';
import { BUSINESS, ROUTE_PATHS, SITE_IMAGES, type Language, type PageRoute } from '../data/business';
import { TRANSLATIONS } from '../data/translations';
import { ResidentialImage } from '../components/ResidentialImage';

interface HomePageProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ language, onNavigate }: HomePageProps) {
  const t = TRANSLATIONS[language];
  const [openFaqId, setOpenFaqId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  const previewFaqs = t.faq.items.slice(0, 4);

  const bandCards: {
    route: PageRoute;
    title: string;
    description: string;
    linkLabel: string;
  }[] =
    language === 'en'
      ? [
          {
            route: 'about',
            title: 'About Our Community',
            description:
              'A Hispanic-owned assisted living community rooted in dignity, hospitality, and respect for each resident’s individuality.',
            linkLabel: 'Learn more',
          },
          {
            route: 'services',
            title: 'Living & Services',
            description:
              'Explore how assisted living supports everyday routines and speak with management to confirm services tailored to individual needs.',
            linkLabel: 'Explore services',
          },
          {
            route: 'life',
            title: 'Life at Angelica Palms',
            description:
              'Discover a peaceful residential atmosphere shaped around comfort, personal preferences, and meaningful family connection.',
            linkLabel: 'See residential life',
          },
        ]
      : [
          {
            route: 'about',
            title: 'Sobre nuestra comunidad',
            description:
              'Una comunidad de vida asistida de propiedad hispana basada en la dignidad, la hospitalidad y el respeto por cada residente.',
            linkLabel: 'Conocer más',
          },
          {
            route: 'services',
            title: 'Vida y servicios',
            description:
              'Comprenda cómo la vida asistida apoya la rutina diaria y confirme directamente con la administración los servicios actuales.',
            linkLabel: 'Explorar servicios',
          },
          {
            route: 'life',
            title: 'La vida en Angelica Palms',
            description:
              'Descubra un entorno residencial tranquilo centrado en el bienestar cotidiano, las preferencias personales y la cercanía familiar.',
            linkLabel: 'Ver la vida aquí',
          },
        ];

  return (
    <div className="bg-[#FAF9F5]">
      {/* 1. Hero Section — Calm Residential Hospitality Split */}
      <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#5B6860] mb-4">
                {t.home.eyebrow}
              </p>

              <h1 className="text-[2.25rem] sm:text-[2.75rem] lg:text-[3.1rem] font-semibold leading-[1.14] text-[#1B261F] mb-3.5 max-w-[16ch]">
                {language === 'en' ? (
                  <>
                    Welcome to{' '}
                    <span className="italic text-[#174C29]">Angelica Palms ALF</span>
                  </>
                ) : (
                  <>
                    Bienvenidos a{' '}
                    <span className="italic text-[#174C29]">Angelica Palms ALF</span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-[17px] font-medium text-[#367FA4] mb-5">
                {language === 'en'
                  ? 'Assisted Living Community — Tampa, Florida'
                  : 'Comunidad de Vida Asistida — Tampa, Florida'}
              </p>

              <p className="text-base sm:text-[17px] leading-[1.7] text-[#39463E] mb-6 max-w-xl">
                {t.home.heroSubtitle} {t.home.heroIdentityLine}
              </p>

              {/* Two Quiet Hospitality Highlights */}
              <ul className="space-y-3 mb-8 text-sm sm:text-[15px] text-[#39463E]">
                <li className="flex items-start gap-3">
                  <span
                    className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full border border-[#174C29]/25 bg-white text-[#174C29] shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>
                    <strong className="font-semibold text-[#1B261F]">
                      {language === 'en' ? 'Respect & Comfort:' : 'Respeto y comodidad:'}
                    </strong>{' '}
                    {language === 'en'
                      ? 'A peaceful, home-like residential setting focused on personal dignity.'
                      : 'Un entorno residencial tranquilo centrado en la dignidad personal.'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full border border-[#174C29]/25 bg-white text-[#174C29] shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>
                    <strong className="font-semibold text-[#1B261F]">
                      {language === 'en' ? 'Bilingual Communication:' : 'Comunicación bilingüe:'}
                    </strong>{' '}
                    {language === 'en'
                      ? 'Hispanic-owned and welcoming to families in both English and Spanish.'
                      : 'De propiedad hispana, recibiendo a las familias en español e inglés.'}
                  </span>
                </li>
              </ul>

              {/* Primary Deep Palm Green + Secondary Warm Gold Button Hierarchy */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={ROUTE_PATHS.contact}
                  onClick={(e) => handleNav(e, 'contact')}
                  className="btn-primary px-7 py-3.5"
                >
                  <span>{t.home.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#E4B75D]" aria-hidden="true" />
                </a>

                <a
                  href={ROUTE_PATHS.about}
                  onClick={(e) => handleNav(e, 'about')}
                  className="btn-gold px-7 py-3.5"
                >
                  <span>{t.home.heroSecondaryCta}</span>
                </a>
              </div>

              <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#5B6860]">
                <span>
                  {language === 'en'
                    ? 'Questions or inquiries? Call'
                    : '¿Preguntas o consultas? Llame al'}
                </span>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold text-[#174C29] hover:text-[#367FA4] underline underline-offset-4 tabular-nums transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                <span className="text-[#174C29]/25" aria-hidden="true">
                  ·
                </span>
                <span>{BUSINESS.address}</span>
              </p>
            </div>

            {/* Gallery-Matted Residential Hero Photograph */}
            <div className="lg:col-span-6">
              <ResidentialImage
                src={SITE_IMAGES.heroLiving}
                alt={t.home.heroImageAlt}
                aspectClass="aspect-[16/11] sm:aspect-[4/3]"
                priority
                overlay={
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C2B17]/80 via-[#0C2B17]/30 to-transparent px-5 pt-14 pb-4 flex items-end justify-between gap-4 text-xs text-white/95">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#E4B75D] shrink-0" aria-hidden="true" />
                      <span>{BUSINESS.address}</span>
                    </span>
                    <span className="font-medium text-[#E4B75D] whitespace-nowrap">
                      {language === 'en' ? 'Open 24/7' : 'Abierto 24/7'}
                    </span>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Floating Deep Palm Green Hospitality Showcase Band */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-[#174C29] text-white p-6 sm:p-9 lg:p-11 shadow-[0_24px_60px_-28px_rgba(23,76,41,0.48)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
              {/* Three Tonal Cards */}
              <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-5">
                {bandCards.map((card) => (
                  <div
                    key={card.route}
                    className="rounded-2xl bg-white/[0.06] border border-white/[0.10] hover:bg-white/[0.09] p-6 flex flex-col justify-between transition-colors duration-200"
                  >
                    <div>
                      <h2 className="font-serif italic text-[1.3rem] font-semibold text-white mb-3">
                        {card.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#EBF2ED]/82 mb-5">
                        {card.description}
                      </p>
                    </div>
                    <a
                      href={ROUTE_PATHS[card.route]}
                      onClick={(e) => handleNav(e, card.route)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4B75D] hover:text-white transition-colors"
                    >
                      <span>{card.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>

              {/* Right Hairline-Separated Location & Hours Column */}
              <div className="lg:col-span-3 border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0 lg:border-l lg:border-white/15 lg:pl-7 flex flex-col justify-center space-y-3">
                <p className="text-xs font-semibold text-[#E4B75D]">
                  {t.home.addressLabel}
                </p>
                <div className="space-y-0.5">
                  <p className="text-base font-semibold text-white">3227 Palmetto St</p>
                  <p className="text-base font-semibold text-white">Tampa, FL</p>
                </div>
                <div className="space-y-1.5 pt-0.5">
                  <a
                    href={BUSINESS.phoneHref}
                    className="block text-sm font-medium text-[#EBF2ED] hover:text-[#E4B75D] tabular-nums transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS.emailHref}
                    className="block text-xs font-medium text-[#EBF2ED]/88 hover:text-[#E4B75D] break-all transition-colors"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-[#EBF2ED]/72">
                  {t.home.hoursValue}. {t.home.hoursClarification}
                </p>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8AC8E6] hover:text-white pt-1 transition-colors"
                >
                  <span>
                    {language === 'en' ? 'Open in Google Maps' : 'Abrir en Google Maps'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Welcome & Assisted Living Philosophy — Open White Editorial Band */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-y border-[#174C29]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-[#367FA4]">{t.home.welcomeEyebrow}</p>
              <h2 className="text-[1.95rem] sm:text-[2.35rem] font-bold leading-[1.2] text-[#174C29]">
                {t.home.welcomeTitle}
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.7] text-[#1B261F]">
                {t.home.welcomeIntro}
              </p>
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#39463E]">
                {t.home.welcomeExplanation}
              </p>

              {/* Clean Hairline 2x2 Pillar Grid — Zero Template Numbers or Nested Boxes */}
              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#174C29]/12">
                {t.home.welcomePillars.map((pillar) => (
                  <div key={pillar.title} className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-[#174C29]">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-[#48564D]">{pillar.text}</p>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-[#5B6860] pt-2">
                {t.home.welcomeDisclaimerNote}
              </p>
            </div>

            <div className="lg:col-span-6">
              <ResidentialImage
                src={SITE_IMAGES.diningWarm}
                alt={
                  language === 'en'
                    ? 'A sunlit Florida residential dining room with a warm wood table, fresh white flowers, plantation shutters, and indoor greenery.'
                    : 'Un comedor residencial soleado en Florida con mesa de madera cálida, flores blancas frescas, persianas blancas y vegetación interior.'
                }
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Hispanic-Owned & Bilingual Editorial Feature — Soft Warm Linen */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F3F0E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <ResidentialImage
                src={SITE_IMAGES.familyVisit}
                alt={t.home.bilingualImageAlt}
                aspectClass="aspect-[4/3]"
              />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <p className="text-sm font-medium text-[#BA8624]">{t.home.bilingualEyebrow}</p>
              <h2 className="text-[1.95rem] sm:text-[2.35rem] font-bold leading-[1.2] text-[#174C29]">
                {t.home.bilingualTitle}
              </h2>

              <blockquote className="font-serif text-lg sm:text-[1.28rem] leading-[1.65] text-[#1B261F]">
                “{t.home.bilingualPrimaryText}”
              </blockquote>

              <div className="pt-6 border-t border-[#174C29]/14 space-y-2">
                <p className="text-xs font-semibold text-[#367FA4]">
                  {t.home.bilingualMirrorLabel}
                </p>
                <p className="text-sm sm:text-[15px] leading-[1.7] text-[#39463E] italic">
                  “{t.home.bilingualMirrorText}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Minimalist FAQ Preview & Direct Contact Invitation */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Calm Hairline FAQ Preview */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#367FA4] mb-2.5">
                {t.home.faqPreviewEyebrow}
              </p>
              <h2 className="text-[1.9rem] sm:text-[2.25rem] font-bold leading-tight text-[#174C29] mb-3">
                {t.home.faqPreviewTitle}
              </h2>
              <p className="text-base text-[#48564D] leading-relaxed mb-8">
                {t.home.faqPreviewSubtitle}
              </p>

              <div className="border-t border-[#174C29]/14 divide-y divide-[#174C29]/12">
                {previewFaqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full py-5 text-left flex items-center justify-between gap-4 group cursor-pointer"
                      >
                        <span className="font-serif text-[1.08rem] sm:text-[1.15rem] font-semibold text-[#174C29] group-hover:text-[#367FA4] transition-colors">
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
                        <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-[1.7] text-[#39463E]">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-7">
                <a
                  href={ROUTE_PATHS.faq}
                  onClick={(e) => handleNav(e, 'faq')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#174C29] hover:text-[#367FA4] transition-colors"
                >
                  <span>{t.home.faqViewAll}</span>
                  <ArrowRight className="w-4 h-4 text-[#D9A33B]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Refined Contact Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-[24px] p-7 sm:p-9 border border-[#174C29]/10 shadow-[0_20px_50px_-24px_rgba(23,76,41,0.16)] space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#BA8624] mb-2">
                    {t.home.contactEyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-[1.75rem] font-bold leading-snug text-[#174C29] mb-2.5">
                    {t.home.contactTitle}
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#48564D]">
                    {t.home.contactSubtitle}
                  </p>
                </div>

                <div className="space-y-4 pt-5 border-t border-[#174C29]/10 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#D9A33B] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#5B6860]">{t.home.phoneLabel}</p>
                      <a
                        href={BUSINESS.phoneHref}
                        className="text-base font-semibold text-[#174C29] hover:text-[#367FA4] tabular-nums transition-colors"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#367FA4] mt-1 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#5B6860]">{t.contact.emailLabel}</p>
                      <a
                        href={BUSINESS.emailHref}
                        className="text-[15px] font-medium text-[#174C29] hover:text-[#367FA4] break-all transition-colors"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#4B9DC6] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#5B6860]">{t.home.addressLabel}</p>
                      <p className="text-[15px] font-medium text-[#1B261F]">{BUSINESS.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#174C29] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#5B6860]">{t.home.hoursLabel}</p>
                      <p className="text-sm font-medium text-[#1B261F]">{t.home.hoursValue}</p>
                      <p className="text-xs leading-relaxed text-[#5B6860] mt-1">
                        {t.home.hoursClarification}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={ROUTE_PATHS.contact}
                    onClick={(e) => handleNav(e, 'contact')}
                    className="btn-primary flex-1"
                  >
                    <span>{t.common.contactUs}</span>
                    <ArrowRight className="w-4 h-4 text-[#E4B75D]" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ocean"
                  >
                    <span>{t.common.getDirections}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
