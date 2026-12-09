import { useState, useRef } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { BUSINESS, type Language } from '../data/business';
import { TRANSLATIONS } from '../data/translations';

interface ContactPageProps {
  language: Language;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  preferredLanguage: 'English' | 'Spanish';
  preferredContactMethod: 'Phone' | 'Email' | 'Either';
  message: string;
  consent: boolean;
  website: string; // Honeypot spam field
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
  consent?: string;
  submit?: string;
}

interface SubmissionResult {
  status: 'delivered' | 'pending_email_config';
  referenceId: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage({ language }: ContactPageProps) {
  const t = TRANSLATIONS[language];
  const formLoadedAtRef = useRef<number>(Date.now());

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    preferredLanguage: language === 'es' ? 'Spanish' : 'English',
    preferredContactMethod: 'Phone',
    message: '',
    consent: false,
    website: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const validate = (state: FormState): FormErrors => {
    const next: FormErrors = {};
    if (state.fullName.trim().length < 2) {
      next.fullName = t.contact.errors.fullNameRequired;
    }
    const phoneDigits = state.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      next.phone = t.contact.errors.phoneInvalid;
    }
    if (!EMAIL_PATTERN.test(state.email.trim())) {
      next.email = t.contact.errors.emailInvalid;
    }
    if (state.message.trim().length < 10) {
      next.message = t.contact.errors.messageRequired;
    }
    if (!state.consent) {
      next.consent = t.contact.errors.consentRequired;
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          preferredLanguage: form.preferredLanguage,
          preferredContactMethod: form.preferredContactMethod,
          message: form.message.trim(),
          consent: form.consent,
          website: form.website,
          formLoadedAt: formLoadedAtRef.current,
          uiLanguage: language,
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (response.status === 429) {
        setErrors({ submit: t.contact.errors.rateLimited });
        return;
      }

      if (!response.ok) {
        setErrors({
          submit:
            typeof payload?.error === 'string'
              ? payload.error
              : t.contact.errors.genericSubmitError,
        });
        return;
      }

      setResult({
        status: payload.status === 'delivered' ? 'delivered' : 'pending_email_config',
        referenceId: String(payload.referenceId ?? 'AP-INQ'),
      });
    } catch {
      setErrors({ submit: t.contact.errors.genericSubmitError });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setErrors({});
    formLoadedAtRef.current = Date.now();
    setForm({
      fullName: '',
      phone: '',
      email: '',
      preferredLanguage: language === 'es' ? 'Spanish' : 'English',
      preferredContactMethod: 'Phone',
      message: '',
      consent: false,
      website: '',
    });
  };

  return (
    <div className="bg-[#FAF9F5]">
      {/* Architectural Editorial Header */}
      <section className="pt-14 pb-12 sm:pt-18 sm:pb-16 border-b border-[#174C29]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#BA8624] mb-3">{t.contact.eyebrow}</p>
            <h1 className="text-[2.15rem] sm:text-[2.65rem] lg:text-[2.95rem] font-semibold leading-[1.15] text-[#174C29] mb-5">
              {t.contact.title}
            </h1>
            <p className="text-base sm:text-lg leading-[1.7] text-[#39463E]">
              {t.contact.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Confirmed Business Info + Map */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white rounded-[24px] p-7 sm:p-8 border border-[#174C29]/10 shadow-[0_16px_42px_-24px_rgba(23,76,41,0.16)] space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#174C29]">{BUSINESS.name}</h2>
                  <p className="text-xs font-medium text-[#367FA4] mt-1">
                    {t.common.hispanicOwnedBilingual}
                  </p>
                </div>

                <dl className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#D9A33B] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#5B6860] mb-0.5">
                        {t.contact.phoneLabel}
                      </dt>
                      <dd>
                        <a
                          href={BUSINESS.phoneHref}
                          className="text-lg font-semibold text-[#174C29] hover:text-[#367FA4] tabular-nums transition-colors"
                        >
                          {BUSINESS.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#4B9DC6] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#5B6860] mb-0.5">
                        {t.contact.addressLabel}
                      </dt>
                      <dd className="text-base font-medium text-[#1B261F]">{BUSINESS.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#367FA4] mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-[#5B6860] mb-0.5">
                        {t.contact.emailLabel}
                      </dt>
                      <dd>
                        <a
                          href={BUSINESS.emailHref}
                          className="text-base font-semibold text-[#174C29] hover:text-[#367FA4] break-all transition-colors"
                        >
                          {BUSINESS.email}
                        </a>
                      </dd>
                      <p className="text-xs leading-relaxed text-[#5B6860] mt-1">
                        {t.contact.emailHelperNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#174C29] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#5B6860] mb-0.5">
                        {t.contact.hoursLabel}
                      </dt>
                      <dd className="text-sm font-semibold text-[#1B261F]">
                        {t.contact.hoursValue}
                      </dd>
                      <p className="text-xs leading-relaxed text-[#5B6860] mt-1.5">
                        {t.contact.hoursNote}
                      </p>
                    </div>
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#174C29]/10 flex flex-col sm:flex-row gap-3">
                  <a href={BUSINESS.phoneHref} className="btn-gold flex-1 tabular-nums">
                    <Phone className="w-4 h-4 text-[#143B21]" aria-hidden="true" />
                    <span>{t.common.callUs}</span>
                  </a>
                  <a
                    href={BUSINESS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ocean flex-1"
                  >
                    <span>{t.common.getDirections}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="bg-white rounded-[24px] overflow-hidden border border-[#174C29]/10 shadow-[0_16px_42px_-24px_rgba(23,76,41,0.16)]">
                <div className="px-6 py-4 border-b border-[#174C29]/10 flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[#174C29]">{t.contact.mapHeading}</h3>
                  <a
                    href={BUSINESS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#367FA4] hover:text-[#174C29] hover:underline inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <span>{t.common.getDirections}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="w-full h-72 bg-[#F1EDE2]">
                  <iframe
                    title={t.contact.mapIframeTitle}
                    src={BUSINESS.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Contact Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-[#174C29]/10 shadow-[0_16px_42px_-24px_rgba(23,76,41,0.16)]">
                <h2 className="text-2xl sm:text-[1.95rem] font-bold text-[#174C29] mb-2">
                  {t.contact.formHeading}
                </h2>
                <p className="text-base text-[#39463E] mb-6">{t.contact.formIntro}</p>

                {/* Mandatory Sensitive Information Warning */}
                <div
                  role="note"
                  className="mb-7 rounded-xl bg-[#FAF3E3] border border-[#D9A33B]/40 p-4 sm:p-5 flex items-start gap-3"
                >
                  <Info className="w-5 h-5 text-[#8E6214] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-xs sm:text-sm leading-relaxed text-[#1B261F]">
                    {t.contact.sensitiveInfoNotice}
                  </p>
                </div>

                {result ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-2xl p-6 sm:p-8 border space-y-4 ${
                      result.status === 'delivered'
                        ? 'bg-[#EBF2ED] border-[#174C29]/25'
                        : 'bg-[#ECF5FA] border-[#4B9DC6]/35'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {result.status === 'delivered' ? (
                        <CheckCircle2
                          className="w-6 h-6 text-[#174C29] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Info
                          className="w-6 h-6 text-[#367FA4] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-[#174C29]">
                          {result.status === 'delivered'
                            ? t.contact.confirmation.deliveredTitle
                            : t.contact.confirmation.pendingConfigTitle}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-[#1B261F]">
                          {result.status === 'delivered'
                            ? t.contact.confirmation.deliveredBody
                            : t.contact.confirmation.pendingConfigBody}
                        </p>
                        <p className="text-xs font-semibold text-[#5B6860] tabular-nums">
                          {t.contact.confirmation.referenceLabel}: {result.referenceId}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a href={BUSINESS.phoneHref} className="btn-gold tabular-nums">
                        <Phone className="w-4 h-4 text-[#143B21]" aria-hidden="true" />
                        <span>{t.contact.confirmation.pendingConfigCallPrompt}</span>
                      </a>
                      <a href={BUSINESS.emailHref} className="btn-ocean">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>{BUSINESS.email}</span>
                      </a>
                      <button type="button" onClick={handleReset} className="btn-surface">
                        {t.contact.confirmation.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Honeypot field for spam protection */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                      />
                    </div>

                    {errors.submit && (
                      <div
                        role="alert"
                        className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-2.5 text-sm text-red-900"
                      >
                        <AlertCircle
                          className="w-5 h-5 text-red-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{errors.submit}</span>
                      </div>
                    )}

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#1B261F] mb-1.5"
                      >
                        {t.contact.fields.fullName}{' '}
                        <span className="text-xs font-normal text-[#5B6860]">
                          ({t.contact.fields.requiredIndicator})
                        </span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={t.contact.fields.fullNamePlaceholder}
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`w-full rounded-xl border px-4 py-3 text-base text-[#1B261F] bg-[#FAF9F5] placeholder:text-[#5B6860]/70 ${
                          errors.fullName ? 'border-red-600' : 'border-[#174C29]/20'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-[#1B261F] mb-1.5"
                        >
                          {t.contact.fields.phone}{' '}
                          <span className="text-xs font-normal text-[#5B6860]">
                            ({t.contact.fields.requiredIndicator})
                          </span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder={t.contact.fields.phonePlaceholder}
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          className={`w-full rounded-xl border px-4 py-3 text-base text-[#1B261F] bg-[#FAF9F5] placeholder:text-[#5B6860]/70 tabular-nums ${
                            errors.phone ? 'border-red-600' : 'border-[#174C29]/20'
                          }`}
                        />
                        {errors.phone && (
                          <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[#1B261F] mb-1.5"
                        >
                          {t.contact.fields.email}{' '}
                          <span className="text-xs font-normal text-[#5B6860]">
                            ({t.contact.fields.requiredIndicator})
                          </span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder={t.contact.fields.emailPlaceholder}
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={`w-full rounded-xl border px-4 py-3 text-base text-[#1B261F] bg-[#FAF9F5] placeholder:text-[#5B6860]/70 ${
                            errors.email ? 'border-red-600' : 'border-[#174C29]/20'
                          }`}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Preferred Language & Preferred Contact Method */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="preferredLanguage"
                          className="block text-sm font-medium text-[#1B261F] mb-1.5"
                        >
                          {t.contact.fields.preferredLanguage}
                        </label>
                        <select
                          id="preferredLanguage"
                          name="preferredLanguage"
                          value={form.preferredLanguage}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              preferredLanguage: e.target.value as 'English' | 'Spanish',
                            })
                          }
                          className="w-full min-h-[50px] rounded-xl border border-[#174C29]/20 px-4 py-3 text-base text-[#1B261F] bg-[#FAF9F5]"
                        >
                          <option value="English">{t.contact.fields.langEnglish}</option>
                          <option value="Spanish">{t.contact.fields.langSpanish}</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="preferredContactMethod"
                          className="block text-sm font-medium text-[#1B261F] mb-1.5"
                        >
                          {t.contact.fields.preferredContactMethod}
                        </label>
                        <select
                          id="preferredContactMethod"
                          name="preferredContactMethod"
                          value={form.preferredContactMethod}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              preferredContactMethod: e.target.value as
                                | 'Phone'
                                | 'Email'
                                | 'Either',
                            })
                          }
                          className="w-full min-h-[50px] rounded-xl border border-[#174C29]/20 px-4 py-3 text-base text-[#1B261F] bg-[#FAF9F5]"
                        >
                          <option value="Phone">{t.contact.fields.methodPhone}</option>
                          <option value="Email">{t.contact.fields.methodEmail}</option>
                          <option value="Either">{t.contact.fields.methodEither}</option>
                        </select>
                      </div>
                    </div>

                    {/* General Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[#1B261F] mb-1.5"
                      >
                        {t.contact.fields.message}{' '}
                        <span className="text-xs font-normal text-[#5B6860]">
                          ({t.contact.fields.requiredIndicator})
                        </span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        maxLength={2000}
                        placeholder={t.contact.fields.messagePlaceholder}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`w-full rounded-xl border px-4 py-3 text-base text-[#1B261F] bg-[#FAF9F5] placeholder:text-[#5B6860]/70 ${
                          errors.message ? 'border-red-600' : 'border-[#174C29]/20'
                        }`}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Consent Checkbox */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={form.consent}
                          onChange={(e) => {
                            setForm({ ...form, consent: e.target.checked });
                            if (errors.consent) setErrors({ ...errors, consent: undefined });
                          }}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? 'consent-error' : undefined}
                          className="mt-1 w-4 h-4 rounded border-[#174C29]/40 accent-[#174C29] shrink-0"
                        />
                        <span className="text-sm leading-relaxed text-[#39463E]">
                          {t.contact.fields.consentLabel}
                        </span>
                      </label>
                      {errors.consent && (
                        <p id="consent-error" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.consent}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full sm:w-auto px-8 py-3.5 text-base disabled:opacity-60"
                    >
                      {submitting
                        ? t.contact.fields.submittingButton
                        : t.contact.fields.submitButton}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
