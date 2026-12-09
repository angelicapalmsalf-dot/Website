import { Phone, Mail } from 'lucide-react';
import { BUSINESS, type Language } from '../data/business';
import { TRANSLATIONS } from '../data/translations';

interface LegalPageProps {
  language: Language;
}

export function PrivacyPolicyPage({ language }: LegalPageProps) {
  const t = TRANSLATIONS[language];

  return (
    <article className="bg-[#FAF9F5] py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10 pb-8 border-b border-[#174C29]/12">
          <p className="text-[13px] font-medium text-[#367FA4] mb-3">{t.privacy.eyebrow}</p>
          <h1 className="text-3xl sm:text-[2.5rem] font-semibold text-[#174C29] mb-4">
            {t.privacy.title}
          </h1>
          <p className="text-base leading-[1.75] text-[#39463E] mb-5">{t.privacy.intro}</p>
          <div className="rounded-xl bg-[#FAF3E3] border border-[#D9A33B]/40 p-5 text-sm leading-relaxed text-[#1B261F]">
            {t.privacy.hipaaNotice}
          </div>
        </header>

        <div className="space-y-9">
          {t.privacy.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl sm:text-[1.45rem] font-bold text-[#174C29]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-[1.75] text-[#39463E]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export function DisclaimerPage({ language }: LegalPageProps) {
  const t = TRANSLATIONS[language];

  return (
    <article className="bg-[#FAF9F5] py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10 pb-8 border-b border-[#174C29]/12">
          <p className="text-[13px] font-medium text-[#BA8624] mb-3">{t.disclaimer.eyebrow}</p>
          <h1 className="text-3xl sm:text-[2.5rem] font-semibold text-[#174C29] mb-4">
            {t.disclaimer.title}
          </h1>
          <p className="text-base leading-[1.75] text-[#39463E]">{t.disclaimer.intro}</p>
        </header>

        <div className="space-y-9">
          {t.disclaimer.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl sm:text-[1.45rem] font-bold text-[#174C29]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-[1.75] text-[#39463E]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export function AccessibilityPage({ language }: LegalPageProps) {
  const t = TRANSLATIONS[language];

  return (
    <article className="bg-[#FAF9F5] py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10 pb-8 border-b border-[#174C29]/12">
          <p className="text-[13px] font-medium text-[#367FA4] mb-3">{t.accessibility.eyebrow}</p>
          <h1 className="text-3xl sm:text-[2.5rem] font-semibold text-[#174C29] mb-4">
            {t.accessibility.title}
          </h1>
          <p className="text-base leading-[1.75] text-[#39463E]">{t.accessibility.intro}</p>
        </header>

        <section className="space-y-4 mb-10">
          <h2 className="text-xl sm:text-[1.45rem] font-bold text-[#174C29]">
            {t.accessibility.measuresHeading}
          </h2>
          <ul className="list-disc pl-6 space-y-2.5 text-base leading-[1.75] text-[#39463E]">
            {t.accessibility.measures.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-[22px] p-7 sm:p-8 border border-[#174C29]/10 shadow-[0_12px_32px_-22px_rgba(23,76,41,0.16)] space-y-4">
          <h2 className="text-xl sm:text-[1.45rem] font-bold text-[#174C29]">
            {t.accessibility.feedbackHeading}
          </h2>
          <p className="text-base leading-[1.75] text-[#39463E]">{t.accessibility.feedbackText}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href={BUSINESS.phoneHref} className="btn-gold tabular-nums">
              <Phone className="w-4 h-4 text-[#143B21]" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <a href={BUSINESS.emailHref} className="btn-ocean">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{BUSINESS.email}</span>
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
