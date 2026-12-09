import { BUSINESS, type Language, type PageRoute } from './business';

export interface ServiceCategoryItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  confirmationNote: string;
}

export interface LifeAreaItem {
  id: string;
  number: string;
  title: string;
  description: string;
  detailNote: string;
  imageKey?: 'heroLiving' | 'diningWarm' | 'patioCourtyard' | 'residentSuite' | 'familyVisit';
  imageAlt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteContent {
  meta: Record<PageRoute, { title: string; description: string }>;
  common: {
    skipToContent: string;
    callUs: string;
    callNow: string;
    contactUs: string;
    getDirections: string;
    learnMore: string;
    open247Label: string;
    open247Note: string;
    hispanicOwnedBilingual: string;
    menuOpen: string;
    menuClose: string;
    languageToggleAria: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    life: string;
    contact: string;
    faq: string;
    privacy: string;
    disclaimer: string;
    accessibility: string;
  };
  home: {
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroIdentityLine: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    welcomeEyebrow: string;
    welcomeTitle: string;
    welcomeIntro: string;
    welcomeExplanation: string;
    welcomePillars: { title: string; text: string }[];
    welcomeDisclaimerNote: string;
    bilingualEyebrow: string;
    bilingualTitle: string;
    bilingualPrimaryText: string;
    bilingualMirrorLabel: string;
    bilingualMirrorText: string;
    bilingualImageAlt: string;
    faqPreviewEyebrow: string;
    faqPreviewTitle: string;
    faqPreviewSubtitle: string;
    faqViewAll: string;
    contactEyebrow: string;
    contactTitle: string;
    contactSubtitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    hoursClarification: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    identityTitle: string;
    identityParagraphs: string[];
    valuesEyebrow: string;
    valuesTitle: string;
    values: { number: string; title: string; description: string }[];
    ownerNoteEyebrow: string;
    ownerNoteTitle: string;
    ownerNoteBody: string;
    ownerNoteSubtext: string;
    imageAlt: string;
    ctaTitle: string;
    ctaText: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    overviewTitle: string;
    overviewParagraphs: string[];
    eligibilityTitle: string;
    eligibilityText: string;
    authorizationNotice: string;
    guidanceTitle: string;
    guidanceIntro: string;
    categoriesHeading: string;
    categories: ServiceCategoryItem[];
    contactPromptTitle: string;
    contactPromptText: string;
  };
  life: {
    eyebrow: string;
    title: string;
    subtitle: string;
    areas: LifeAreaItem[];
    visitCtaTitle: string;
    visitCtaText: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    detailsHeading: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    emailHelperNote: string;
    hoursLabel: string;
    hoursValue: string;
    hoursNote: string;
    mapHeading: string;
    mapIframeTitle: string;
    formHeading: string;
    formIntro: string;
    sensitiveInfoNotice: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      preferredLanguage: string;
      langEnglish: string;
      langSpanish: string;
      preferredContactMethod: string;
      methodPhone: string;
      methodEmail: string;
      methodEither: string;
      message: string;
      messagePlaceholder: string;
      consentLabel: string;
      submitButton: string;
      submittingButton: string;
      requiredIndicator: string;
    };
    errors: {
      fullNameRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
      messageRequired: string;
      consentRequired: string;
      genericSubmitError: string;
      rateLimited: string;
    };
    confirmation: {
      deliveredTitle: string;
      deliveredBody: string;
      pendingConfigTitle: string;
      pendingConfigBody: string;
      pendingConfigCallPrompt: string;
      referenceLabel: string;
      sendAnother: string;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    generalNote: string;
    items: FaqItem[];
    stillHaveQuestionsTitle: string;
    stillHaveQuestionsText: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    intro: string;
    hipaaNotice: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  disclaimer: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  accessibility: {
    eyebrow: string;
    title: string;
    intro: string;
    measuresHeading: string;
    measures: string[];
    feedbackHeading: string;
    feedbackText: string;
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    legalHeading: string;
    contactHeading: string;
    licenseDisclosure: string;
    hoursLine: string;
    photoNotice: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteContent> = {
  en: {
    meta: {
      home: {
        title: 'Angelica Palms ALF | Assisted Living Facility in Tampa, FL',
        description:
          'Angelica Palms ALF is a Hispanic-owned, bilingual assisted living community in Tampa, Florida. Open 24/7. Call (813) 495-0645 for English or Spanish inquiries.',
      },
      about: {
        title: 'About Us | Angelica Palms ALF — Tampa Assisted Living',
        description:
          'Learn about Angelica Palms ALF, a Hispanic-owned bilingual assisted living facility in Tampa, FL dedicated to dignity, cultural understanding, and family connection.',
      },
      services: {
        title: 'Living & Services | Angelica Palms ALF — Tampa, FL',
        description:
          'Understand assisted living in Tampa and explore service categories at Angelica Palms ALF. Contact (813) 495-0645 to confirm current services and eligibility.',
      },
      life: {
        title: 'Life at Angelica Palms | Assisted Living in Tampa, FL',
        description:
          'Explore the warm residential atmosphere and community experience at Angelica Palms ALF in Tampa, Florida. Contact us to speak in English or Spanish.',
      },
      contact: {
        title: 'Contact Us | Angelica Palms ALF — 3227 Palmetto St, Tampa, FL',
        description:
          'Contact Angelica Palms ALF at (813) 495-0645, email angelicapalmsalf@gmail.com, or visit 3227 Palmetto St, Tampa, FL. Bilingual English and Spanish inquiries welcome.',
      },
      faq: {
        title: 'Frequently Asked Questions | Angelica Palms ALF — Tampa, FL',
        description:
          'Answers to common questions about assisted living, bilingual Spanish communication, 24-hour operations, and contacting Angelica Palms ALF in Tampa, Florida.',
      },
      privacy: {
        title: 'Privacy Policy | Angelica Palms ALF',
        description:
          'Read how Angelica Palms ALF collects, uses, and protects information submitted through our website contact form.',
      },
      disclaimer: {
        title: 'Website Disclaimer | Angelica Palms ALF',
        description:
          'Important informational and regulatory disclaimers for prospective residents and families visiting the Angelica Palms ALF website.',
      },
      accessibility: {
        title: 'Accessibility Statement | Angelica Palms ALF',
        description:
          'Our commitment to an accessible, readable, and mobile-friendly website for older adults and families exploring Angelica Palms ALF.',
      },
    },
    common: {
      skipToContent: 'Skip to main content',
      callUs: 'Call Us',
      callNow: 'Call (813) 495-0645',
      contactUs: 'Contact Us',
      getDirections: 'Get Directions',
      learnMore: 'Learn About Our Community',
      open247Label: 'Open 24 hours a day, 7 days a week',
      open247Note:
        'Facility operations are continuous 24/7. Please contact management directly to confirm visiting hours or schedule an in-person visit.',
      hispanicOwnedBilingual: 'Hispanic-Owned · English & Español',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      languageToggleAria: 'Switch website language between English and Spanish',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Living & Services',
      life: 'Life at Angelica Palms',
      contact: 'Contact Us',
      faq: 'FAQ',
      privacy: 'Privacy Policy',
      disclaimer: 'Website Disclaimer',
      accessibility: 'Accessibility',
    },
    home: {
      eyebrow: 'Tampa, Florida · Hispanic-Owned · English & Español',
      heroTitle: 'Welcome to Angelica Palms ALF',
      heroSubtitle:
        'A warm assisted living community where dignity, comfort, and meaningful connections matter.',
      heroIdentityLine:
        'Proudly Hispanic-owned, Angelica Palms ALF serves English- and Spanish-speaking residents and their families in Tampa, Florida.',
      heroPrimaryCta: 'Contact Us',
      heroSecondaryCta: 'Learn About Our Community',
      heroImageAlt:
        'Two smiling older adults sharing tea and warm conversation on a soft ivory sofa in a sunlit Florida living room with palm trees visible through tall windows.',
      welcomeEyebrow: 'Residential Assisted Living',
      welcomeTitle: 'A comfortable place to call home',
      welcomeIntro:
        'Angelica Palms ALF is an assisted living facility in Tampa, Florida, designed around a warm, residential setting rather than a clinical environment.',
      welcomeExplanation:
        'Assisted living communities are designed for older adults who benefit from a supportive residential environment while preserving personal dignity, daily routines, and meaningful connection with loved ones. Because every individual’s needs are unique, specific services and residency eligibility are always discussed and confirmed directly with facility management.',
      welcomePillars: [
        {
          title: 'Respect and Dignity',
          text: 'Every resident is treated as an individual whose life story, pace, and personal privacy are honored every day.',
        },
        {
          title: 'Welcoming Residential Environment',
          text: 'A calm, approachable home-like atmosphere focused on everyday comfort, warmth, and tranquility.',
        },
        {
          title: 'Individuality and Personal Preferences',
          text: 'Attention to each person’s preferences, routines, and cultural traditions so daily life feels familiar.',
        },
        {
          title: 'Open Family Communication',
          text: 'Clear, respectful communication with residents and their families in either English or Spanish.',
        },
      ],
      welcomeDisclaimerNote:
        'Specific offerings, accommodations, and residency eligibility are confirmed directly with Angelica Palms ALF management during an inquiry or personal consultation.',
      bilingualEyebrow: 'Cultural Understanding & Language',
      bilingualTitle: 'Hispanic-owned and welcoming in English and Spanish',
      bilingualPrimaryText:
        'At Angelica Palms, we believe everyone deserves to feel welcomed, respected, and understood. As a Hispanic-owned, bilingual assisted living facility, we value cultural diversity and the importance of communicating with families in the language they feel most comfortable using.',
      bilingualMirrorLabel: 'En Español',
      bilingualMirrorText:
        'En Angelica Palms, creemos que todas las personas merecen sentirse bienvenidas, respetadas y comprendidas. Como un centro de vida asistida bilingüe y de propiedad hispana, valoramos la diversidad cultural y la importancia de comunicarnos con las familias en el idioma en el que se sientan más cómodas.',
      bilingualImageAlt:
        'An older Hispanic woman and her adult daughter smiling together over coffee in a bright, warm residential living room surrounded by green indoor plants.',
      faqPreviewEyebrow: 'Helpful Information',
      faqPreviewTitle: 'Common questions from families',
      faqPreviewSubtitle:
        'Clear, straightforward answers to help you begin your conversation with Angelica Palms ALF.',
      faqViewAll: 'View All Frequently Asked Questions',
      contactEyebrow: 'Connect With Us in Tampa',
      contactTitle: 'Speak with Angelica Palms ALF directly',
      contactSubtitle:
        'Whether you prefer to communicate in English or Spanish, we welcome your questions about our Tampa assisted living community.',
      addressLabel: 'Address',
      phoneLabel: 'Telephone',
      hoursLabel: 'Facility Operations',
      hoursValue: 'Open 24 hours a day, 7 days a week',
      hoursClarification:
        '24-hour availability reflects continuous facility operations. Please call to confirm visiting hours or request a visit.',
    },
    about: {
      eyebrow: 'About Angelica Palms ALF',
      title: 'Rooted in warmth, dignity, and cultural respect',
      subtitle:
        'Angelica Palms ALF is a Hispanic-owned, bilingual assisted living facility in Tampa, Florida, committed to offering a welcoming residential setting for older adults and their families.',
      identityTitle: 'Who we are',
      identityParagraphs: [
        'Choosing an assisted living community is a deeply personal decision for any family. At Angelica Palms ALF, our identity is grounded in hospitality, clear communication, and respect for each resident’s individuality.',
        'As a Hispanic-owned assisted living facility serving the Tampa community, we welcome families from all backgrounds and understand how meaningful it is to speak in the language they feel most comfortable using—whether English or Spanish. When residents and families feel genuinely understood, everyday conversations become calmer, clearer, and more reassuring.',
      ],
      valuesEyebrow: 'Our Guiding Philosophy',
      valuesTitle: 'What guides everyday life at Angelica Palms',
      values: [
        {
          number: '01',
          title: 'Welcoming Hospitality',
          description:
            'We strive to create a residential atmosphere that feels calm, orderly, and inviting rather than institutional.',
        },
        {
          number: '02',
          title: 'Respect and Dignity',
          description:
            'Every interaction begins with patience, courtesy, and regard for each resident’s personal dignity and privacy.',
        },
        {
          number: '03',
          title: 'Individuality',
          description:
            'No two residents are alike. We value personal habits, preferences, and the small routines that make a place feel like home.',
        },
        {
          number: '04',
          title: 'Cultural Understanding',
          description:
            'As a Hispanic-owned community, we appreciate cultural traditions, warmth, and the diverse heritage of Tampa families.',
        },
        {
          number: '05',
          title: 'Bilingual Communication',
          description:
            'Families and residents can communicate comfortably in English or Spanish from the very first inquiry.',
        },
        {
          number: '06',
          title: 'Family Connections',
          description:
            'We recognize that family involvement matters and encourage ongoing, respectful communication with loved ones.',
        },
      ],
      ownerNoteEyebrow: 'A Word of Welcome',
      ownerNoteTitle: 'From our family to yours',
      ownerNoteBody:
        'We know how much trust it takes to explore assisted living for someone you love. Whether you are just beginning to gather information or ready to speak directly with us, we welcome your call in English or Spanish and look forward to answering every question with honesty and care.',
      ownerNoteSubtext:
        'Angelica Palms ALF · Tampa, Florida',
      imageAlt:
        'A shaded residential garden courtyard in Tampa with lush palm trees, stone pavers, and cushioned wicker patio chairs in warm morning sunlight.',
      ctaTitle: 'Would you like to learn more?',
      ctaText: `Contact Angelica Palms ALF directly by phone at ${BUSINESS.phoneDisplay}, by email at ${BUSINESS.email}, or via our inquiry form to speak with management in English or Spanish.`,
    },
    services: {
      eyebrow: 'Living & Services',
      title: 'Understanding assisted living at Angelica Palms ALF',
      subtitle:
        'Clear, accurate guidance on residential assisted living and the key areas families commonly ask about when speaking with management.',
      overviewTitle: 'What assisted living is designed to provide',
      overviewParagraphs: [
        'An assisted living facility (ALF) provides a residential setting for older adults who may benefit from support with day-to-day living in a home-like community rather than a medical clinic or skilled nursing facility.',
        'At Angelica Palms ALF, we believe families deserve accurate, individualized answers tailored to their loved one’s situation. Because offerings and residency suitability depend on personal needs and state licensing guidelines, please speak directly with management to confirm current services.',
      ],
      eligibilityTitle: 'Individual Needs, Eligibility, and Regulations',
      eligibilityText:
        'Services offered and residency eligibility depend on each prospective resident’s individual needs, applicable Florida assisted living regulations, and the facility’s confirmed capabilities and license authorizations.',
      authorizationNotice:
        'Angelica Palms ALF is an assisted living facility, not a hospital or skilled nursing home. Skilled nursing, specialized memory care, or medical treatments are not offered unless specifically authorized and confirmed directly by management.',
      guidanceTitle: 'Confirming Services Directly With Management',
      guidanceIntro:
        'The categories below highlight common areas of residential assisted living that prospective residents and families often inquire about. Availability and specific details for each category are confirmed directly with Angelica Palms ALF management.',
      categoriesHeading: 'Areas of Residential Living & Support',
      categories: [
        {
          id: 'personal-care',
          number: '01',
          title: 'Personal Care',
          summary:
            'Non-medical personal support varies by resident needs and facility license scope.',
          confirmationNote:
            'Please call (813) 495-0645 to confirm current personal care offerings.',
        },
        {
          id: 'adl-assistance',
          number: '02',
          title: 'Activities of Daily Living',
          summary:
            'Day-to-day residential assistance is evaluated individually based on personal routines and capabilities.',
          confirmationNote:
            'Speak with management to review specific daily living support available.',
        },
        {
          id: 'medication',
          number: '03',
          title: 'Medication-Related Assistance',
          summary:
            'Any medication-related assistance is provided strictly within applicable Florida assisted living authorizations.',
          confirmationNote:
            'Contact management directly to confirm permitted medication assistance options.',
        },
        {
          id: 'meals-dietary',
          number: '04',
          title: 'Meals and Dietary Arrangements',
          summary:
            'Daily dining arrangements and dietary considerations are discussed directly with families during consultation.',
          confirmationNote:
            'Ask management about meal schedules and dietary preferences.',
        },
        {
          id: 'housekeeping-laundry',
          number: '05',
          title: 'Housekeeping and Laundry',
          summary:
            'Residential housekeeping, linens, and personal laundry schedules are outlined directly by facility management.',
          confirmationNote:
            'Confirm housekeeping and laundry details during your inquiry.',
        },
        {
          id: 'transportation',
          number: '06',
          title: 'Transportation',
          summary:
            'Availability of local transportation or coordination of third-party options varies by facility arrangement.',
          confirmationNote:
            'Please verify transportation arrangements directly with management.',
        },
        {
          id: 'social-recreation',
          number: '07',
          title: 'Social and Recreational Activities',
          summary:
            'Meaningful everyday engagement and social opportunities help foster warmth and belonging.',
          confirmationNote:
            'Ask management about current community activities and cultural moments.',
        },
        {
          id: 'special-accommodations',
          number: '08',
          title: 'Special Accommodations',
          summary:
            'Individual accommodations are evaluated on a case-by-case basis in alignment with Florida ALF regulations.',
          confirmationNote:
            'Contact us to discuss any specific personal or accessibility needs.',
        },
        {
          id: 'additional-services',
          number: '09',
          title: 'Additional Services',
          summary:
            'Optional or supplemental residential arrangements are always explained clearly and directly before admission.',
          confirmationNote:
            'Call (813) 495-0645 to inquire about any additional services.',
        },
      ],
      contactPromptTitle: 'Have questions about current services or eligibility?',
      contactPromptText: `Please call ${BUSINESS.phoneDisplay}, email ${BUSINESS.email}, or send a general inquiry so management can provide accurate, up-to-date information tailored to your questions.`,
    },
    life: {
      eyebrow: 'Life at Angelica Palms',
      title: 'A warm, peaceful residential atmosphere',
      subtitle:
        'Designed around calm everyday living, coastal warmth, and personal connection. Contact us directly to discuss current accommodations and arrange an in-person visit.',
      areas: [
        {
          id: 'common-living',
          number: '01',
          title: 'Common Living Areas',
          description:
            'Shared living spaces in a residential assisted living community offer welcoming places to unwind, converse with neighbors, and enjoy quiet moments throughout the day.',
          detailNote:
            'Inquire directly with management to experience our shared spaces during a personal visit.',
          imageKey: 'heroLiving',
          imageAlt:
            'Two older adults smiling and sharing tea on an ivory linen sofa in a bright, sunlit Florida living room with palm greenery outside.',
        },
        {
          id: 'accommodations',
          number: '02',
          title: 'Resident Accommodations',
          description:
            'Comfortable residential accommodations are centered on privacy, rest, and creating a personal setting that feels reassuringly familiar.',
          detailNote:
            'Speak with management regarding current room availability, room layouts, and personalization guidelines.',
          imageKey: 'residentSuite',
          imageAlt:
            'A sunlit coastal residential bedroom with ivory and sage bedding, warm wood nightstands, a reading chair by a bright window, and palm trees outside.',
        },
        {
          id: 'dining-areas',
          number: '03',
          title: 'Dining Areas',
          description:
            'Mealtimes bring rhythm, nourishment, and unhurried conversation in a comfortable, home-like residential dining environment.',
          detailNote:
            'Ask management about dining routines and dietary accommodations during your consultation.',
          imageKey: 'diningWarm',
          imageAlt:
            'An inviting Florida residential dining room with a solid wood table, white floral centerpiece, plantation shutters, and a potted green palm.',
        },
        {
          id: 'outdoor-spaces',
          number: '04',
          title: 'Outdoor Spaces',
          description:
            'Tampa’s natural sunshine and gentle breezes inspire a tranquil coastal sensibility that encourages peaceful moments and fresh air.',
          detailNote:
            'Please ask management about available outdoor spaces and accessibility features during a visit.',
          imageKey: 'patioCourtyard',
          imageAlt:
            'A serene Tampa residential garden courtyard shaded by a wooden pergola with cushioned wicker chairs, lush palms, and warm sunlight on stone pavers.',
        },
        {
          id: 'activities-social',
          number: '05',
          title: 'Activities and Social Opportunities',
          description:
            'Everyday conversation, music, hobbies, and shared cultural moments nurture a genuine sense of warmth and community among residents.',
          detailNote:
            'Call (813) 495-0645 to learn about current social and recreational opportunities.',
        },
        {
          id: 'family-visits',
          number: '06',
          title: 'Family Connections and Visits',
          description:
            'Staying close with loved ones is central to resident well-being. We welcome bilingual communication with families and encourage calling ahead to coordinate visits.',
          detailNote:
            'Please contact management directly to confirm visiting hours and tour scheduling. Continuous 24/7 facility operations are separate from visiting hours.',
          imageKey: 'familyVisit',
          imageAlt:
            'An older Hispanic woman and her adult daughter sitting together on an ivory sofa in a warm sunlit living room, smiling over coffee.',
        },
      ],
      visitCtaTitle: 'Experience our Tampa community in person',
      visitCtaText:
        'An in-person visit is the best way to get to know Angelica Palms ALF. Reach out in English or Spanish to inquire about scheduling a visit.',
    },
    contact: {
      eyebrow: 'Contact Angelica Palms ALF',
      title: 'We are here to answer your questions',
      subtitle:
        'Reach out by phone, send an email, or submit a general inquiry below. We welcome conversations in both English and Spanish.',
      detailsHeading: 'Facility Information',
      addressLabel: 'Address',
      phoneLabel: 'Phone Number',
      emailLabel: 'Email',
      emailHelperNote:
        'Email us with general questions, or call (813) 495-0645 for immediate assistance in English or Spanish.',
      hoursLabel: 'Operating Availability',
      hoursValue: 'Open 24 hours a day, 7 days a week',
      hoursNote:
        'Open 24/7 reflects continuous facility operations and does not indicate unrestricted visiting hours. Please call to confirm visiting hours or schedule a tour.',
      mapHeading: 'Location in Tampa, Florida',
      mapIframeTitle: 'Map showing 3227 Palmetto St, Tampa, FL — Angelica Palms ALF',
      formHeading: 'Send a General Inquiry',
      formIntro:
        'Complete the form below and let us know whether you prefer English or Spanish and how you would like to be contacted.',
      sensitiveInfoNotice:
        'Please do not submit confidential medical information, diagnoses, Social Security numbers, financial information, or other sensitive personal information through this form.',
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Your full name',
        phone: 'Phone Number',
        phonePlaceholder: '(813) 000-0000',
        email: 'Email Address',
        emailPlaceholder: 'name@example.com',
        preferredLanguage: 'Preferred Language',
        langEnglish: 'English',
        langSpanish: 'Español (Spanish)',
        preferredContactMethod: 'Preferred Contact Method',
        methodPhone: 'Phone Call',
        methodEmail: 'Email',
        methodEither: 'Either Phone or Email',
        message: 'General Message',
        messagePlaceholder:
          'Share your general questions about Angelica Palms ALF, request information, or ask to schedule a conversation.',
        consentLabel:
          'I consent to Angelica Palms ALF management contacting me using the information provided above regarding my inquiry.',
        submitButton: 'Submit General Inquiry',
        submittingButton: 'Submitting Inquiry…',
        requiredIndicator: 'Required',
      },
      errors: {
        fullNameRequired: 'Please enter your full name.',
        phoneInvalid: 'Please enter a valid 10-digit phone number.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please enter a brief general message (at least 10 characters).',
        consentRequired:
          'Please check the consent box so management may contact you regarding your inquiry.',
        genericSubmitError: `We could not submit your inquiry right now. Please email ${BUSINESS.email} or call us directly at ${BUSINESS.phoneDisplay}.`,
        rateLimited: `Too many submissions in a short period. Please wait a few minutes, email ${BUSINESS.email}, or call ${BUSINESS.phoneDisplay}.`,
      },
      confirmation: {
        deliveredTitle: 'Thank you — your inquiry has been sent',
        deliveredBody: `We have received your general inquiry and forwarded it to Angelica Palms ALF management at ${BUSINESS.email}. If you need immediate assistance, please call ${BUSINESS.phoneDisplay}.`,
        pendingConfigTitle: 'Inquiry reviewed — please email or call us directly',
        pendingConfigBody: `Your inquiry passed all form checks, but automated form delivery to ${BUSINESS.email} is not yet connected on this server. To ensure a prompt reply in English or Spanish, please email ${BUSINESS.email} directly or call Angelica Palms ALF at ${BUSINESS.phoneDisplay}.`,
        pendingConfigCallPrompt: `Call ${BUSINESS.phoneDisplay}`,
        referenceLabel: 'Reference ID',
        sendAnother: 'Send Another Inquiry',
      },
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Clear answers for residents and families',
      subtitle:
        'Straightforward guidance about assisted living and Angelica Palms ALF in Tampa, Florida.',
      generalNote: `For current availability, admission requirements, pricing, visiting hours, or specific services, please speak directly with Angelica Palms ALF at ${BUSINESS.phoneDisplay} or email ${BUSINESS.email}.`,
      items: [
        {
          id: 'what-is-alf',
          question: 'What is an assisted living facility?',
          answer:
            'An assisted living facility (ALF) is a residential living environment for older adults who benefit from support with daily living while valuing personal dignity, privacy, and a home-like community. Unlike a hospital or skilled nursing facility, an ALF focuses on everyday residential living within the scope of its state license.',
        },
        {
          id: 'how-to-inquire',
          question: 'How can I inquire about residency?',
          answer: `You can call Angelica Palms ALF directly at ${BUSINESS.phoneDisplay}, email ${BUSINESS.email}, or submit a general inquiry through our Contact Us page. Management will explain the inquiry process and answer your questions in English or Spanish.`,
        },
        {
          id: 'schedule-tour',
          question: 'Can families schedule a tour?',
          answer:
            'Families are encouraged to call Angelica Palms ALF directly at (813) 495-0645 to inquire about scheduling an in-person tour and confirming available times.',
        },
        {
          id: 'what-services',
          question: 'What services does Angelica Palms offer?',
          answer:
            'Services depend on our facility’s current offerings, individual resident needs, and applicable Florida license authorizations. Please review our Living & Services page and contact management directly at (813) 495-0645 to confirm specific services currently provided.',
        },
        {
          id: 'eligibility',
          question: 'How is residency eligibility determined?',
          answer:
            'Residency eligibility is determined individually based on a prospective resident’s needs, applicable Florida assisted living regulations, required assessments, and whether the facility is appropriately equipped and authorized to meet those needs. Please contact management directly for information on assessments, availability, and payment arrangements.',
        },
        {
          id: 'spanish-communication',
          question: 'Can I communicate with the facility in Spanish?',
          answer:
            'Yes. Angelica Palms ALF is Hispanic-owned and welcomes communication in both English and Spanish. You may call us or submit an inquiry in whichever language is most comfortable for you and your family.',
        },
        {
          id: 'open-24-hours',
          question: 'Is Angelica Palms open 24 hours?',
          answer:
            'Yes, Angelica Palms ALF operates 24 hours a day, 7 days a week. Please note that continuous 24-hour facility operations are separate from visiting hours or tour appointments—please call management to confirm visiting policies.',
        },
        {
          id: 'how-to-contact',
          question: 'How can I contact the facility?',
          answer: `You may call us at ${BUSINESS.phoneDisplay}, email us at ${BUSINESS.email}, visit our location at ${BUSINESS.address}, or send a general message through the Contact Us page on this website.`,
        },
      ],
      stillHaveQuestionsTitle: 'Still have questions?',
      stillHaveQuestionsText: `Speak directly with Angelica Palms ALF in English or Spanish at ${BUSINESS.phoneDisplay}, or email ${BUSINESS.email}.`,
    },
    privacy: {
      eyebrow: 'Legal & Privacy',
      title: 'Privacy Policy',
      intro:
        'Angelica Palms ALF respects the privacy of prospective residents, families, and website visitors. This Privacy Policy explains what information may be collected through this website and how it is handled.',
      hipaaNotice:
        'Important Notice: This website and its general contact inquiry form are intended strictly for general inquiries—not for submitting confidential medical records or protected health information. Angelica Palms ALF does not represent this public website form as a HIPAA-covered medical portal.',
      sections: [
        {
          heading: '1. Information We Collect',
          paragraphs: [
            'When you voluntarily submit our Contact Us inquiry form, we collect only the information you provide: your full name, phone number, email address, preferred language (English or Spanish), preferred contact method, your general message, and your consent to be contacted.',
            'Please do not submit confidential medical information, diagnoses, Social Security numbers, financial account numbers, or other sensitive personal information through this website.',
          ],
        },
        {
          heading: '2. How Contact Inquiries Are Used',
          paragraphs: [
            'Information submitted through the contact form is used solely to respond to your inquiry, communicate with you in your preferred language, provide requested general information about Angelica Palms ALF, or coordinate a follow-up conversation.',
            'We do not sell your personal contact information to third parties.',
          ],
        },
        {
          heading: '3. Third-Party Service Providers',
          paragraphs: [
            'This website may rely on website hosting, email delivery providers, or embedded map services to operate properly. Any service used to transmit contact inquiries processes your contact details only as needed to deliver your message to management.',
          ],
        },
        {
          heading: '4. Cookies and Browser Preferences',
          paragraphs: [
            'This website does not set advertising cookies or third-party behavioral tracking scripts. Your selected language preference (English or Spanish) may be stored locally in your browser so the site remains in your chosen language as you navigate.',
          ],
        },
        {
          heading: '5. Data Retention',
          paragraphs: [
            'Contact inquiry information is retained only as long as reasonably necessary to respond to your request, maintain basic inquiry records, or meet applicable legal requirements.',
          ],
        },
        {
          heading: '6. Security Practices',
          paragraphs: [
            'This website uses HTTPS encryption in transit along with form validation and spam protection. However, no internet transmission or electronic storage method can be guaranteed to be 100% secure, which is why we ask visitors not to transmit sensitive medical or financial data online.',
          ],
        },
        {
          heading: '7. Contacting Management About Privacy',
          paragraphs: [
            `If you have questions about this Privacy Policy or wish to request updates or deletion of a website inquiry, please contact Angelica Palms ALF by phone at ${BUSINESS.phoneDisplay}, by email at ${BUSINESS.email}, or by mail at ${BUSINESS.address}.`,
          ],
        },
      ],
    },
    disclaimer: {
      eyebrow: 'Legal & Regulatory Information',
      title: 'Website Disclaimer',
      intro:
        'Please read the following important notices regarding the information presented on the Angelica Palms ALF website.',
      sections: [
        {
          heading: '1. Informational Purposes Only',
          paragraphs: [
            'All content on this website is provided for general informational purposes to introduce Angelica Palms ALF to prospective residents and their families.',
          ],
        },
        {
          heading: '2. Not a Substitute for an In-Person Visit or Assessment',
          paragraphs: [
            'Website descriptions and photography do not replace an in-person facility visit, a direct conversation with management, or an individualized residency assessment conducted in accordance with Florida assisted living regulations.',
          ],
        },
        {
          heading: '3. Services, Availability, and Eligibility Must Be Confirmed Directly',
          paragraphs: [
            'Current services, room availability, pricing, visiting hours, payment arrangements, and residency eligibility are subject to change and must be confirmed directly with Angelica Palms ALF management. Nothing on this website constitutes a promise or guarantee of admission.',
          ],
        },
        {
          heading: '4. Not Medical Advice & No Guaranteed Outcomes',
          paragraphs: [
            'Nothing on this website constitutes medical, nursing, legal, or financial advice. Always consult a qualified physician or healthcare professional regarding medical conditions or care needs. No specific medical, health, or individual outcome is promised or guaranteed.',
          ],
        },
        {
          heading: '5. Facility Scope & Photography Notice',
          paragraphs: [
            `Angelica Palms ALF is an Assisted Living Facility (Florida License No. ${BUSINESS.licensePlaceholderEn}). It is not a hospital or skilled nursing home. Select photographs displayed on this website are representative residential images used for general visual presentation.`,
          ],
        },
      ],
    },
    accessibility: {
      eyebrow: 'Website Accessibility',
      title: 'Accessibility Statement',
      intro:
        'Angelica Palms ALF is committed to making our website welcoming, legible, and usable for older adults, family caregivers, and visitors using assistive technologies.',
      measuresHeading: 'Accessibility Practices Built Into This Website',
      measures: [
        'Clear, high-contrast typography and generous spacing for comfortable reading.',
        'Full keyboard navigation support with visible focus indicators across menus, links, and form fields.',
        'Semantic HTML headings, landmarks, and descriptive alternative text for images.',
        'Accessible contact forms with explicit labels, clear error messages, and non-color-only state indicators.',
        'Complete bilingual support in English and Spanish without losing page context.',
        'Responsive design across desktop, tablet, and mobile devices, with support for reduced-motion preferences.',
      ],
      feedbackHeading: 'Need Assistance or Want to Report an Issue?',
      feedbackText: `If you experience any difficulty using this website or would prefer to receive information directly by phone or email, please call Angelica Palms ALF at ${BUSINESS.phoneDisplay} or email ${BUSINESS.email} (English or Spanish).`,
    },
    footer: {
      tagline:
        'A welcoming, Hispanic-owned assisted living community in Tampa, Florida serving English- and Spanish-speaking families.',
      navigationHeading: 'Explore',
      legalHeading: 'Information & Legal',
      contactHeading: 'Contact',
      licenseDisclosure: `Assisted Living Facility | Florida License No. ${BUSINESS.licensePlaceholderEn}`,
      hoursLine: 'Open 24 hours a day, 7 days a week (facility operations)',
      photoNotice:
        'Representative residential photography is used for general visual presentation. Contact management directly to confirm current services, accommodations, and visiting hours.',
      copyright: `© ${new Date().getFullYear()} Angelica Palms ALF. All rights reserved.`,
    },
  },

  es: {
    meta: {
      home: {
        title: 'Angelica Palms ALF | Vida Asistida en Tampa, Florida',
        description:
          'Angelica Palms ALF es una comunidad de vida asistida bilingüe y de propiedad hispana en Tampa, Florida. Operamos las 24 horas, los 7 días de la semana. Llame al (813) 495-0645.',
      },
      about: {
        title: 'Sobre nosotros | Angelica Palms ALF — Tampa, FL',
        description:
          'Conozca Angelica Palms ALF, un centro de vida asistida de propiedad hispana en Tampa, FL enfocado en la dignidad, el respeto cultural y la familia.',
      },
      services: {
        title: 'Vida y servicios | Angelica Palms ALF — Tampa, FL',
        description:
          'Conozca cómo funciona la vida asistida en Tampa y consulte las áreas de apoyo en Angelica Palms ALF. Llame al (813) 495-0645 para confirmar detalles.',
      },
      life: {
        title: 'La vida en Angelica Palms | Vida Asistida en Tampa, FL',
        description:
          'Descubra el ambiente residencial acogedor de Angelica Palms ALF en Tampa, Florida. Contáctenos en español o en inglés.',
      },
      contact: {
        title: 'Contacto | Angelica Palms ALF — 3227 Palmetto St, Tampa, FL',
        description:
          'Comuníquese con Angelica Palms ALF al (813) 495-0645, escriba a angelicapalmsalf@gmail.com o consulte nuestra ubicación en 3227 Palmetto St, Tampa, FL.',
      },
      faq: {
        title: 'Preguntas frecuentes | Angelica Palms ALF — Tampa, FL',
        description:
          'Respuestas claras sobre la vida asistida, la atención en español, la operación las 24 horas y cómo contactar a Angelica Palms ALF en Tampa, Florida.',
      },
      privacy: {
        title: 'Política de privacidad | Angelica Palms ALF',
        description:
          'Conozca cómo Angelica Palms ALF recopila, utiliza y protege la información enviada a través de nuestro formulario de contacto.',
      },
      disclaimer: {
        title: 'Aviso legal del sitio web | Angelica Palms ALF',
        description:
          'Avisos informativos y regulatorios importantes para residentes potenciales y familias que visitan el sitio web de Angelica Palms ALF.',
      },
      accessibility: {
        title: 'Declaración de accesibilidad | Angelica Palms ALF',
        description:
          'Nuestro compromiso con un sitio web accesible, legible y fácil de usar para adultos mayores y sus familias en Angelica Palms ALF.',
      },
    },
    common: {
      skipToContent: 'Saltar al contenido principal',
      callUs: 'Llámenos',
      callNow: 'Llamar al (813) 495-0645',
      contactUs: 'Contáctenos',
      getDirections: 'Cómo llegar',
      learnMore: 'Conozca nuestra comunidad',
      open247Label: 'Abierto las 24 horas del día, los 7 días de la semana',
      open247Note:
        'La disponibilidad de 24 horas corresponde a la operación continua del centro. Comuníquese directamente con la administración para confirmar horarios de visita o coordinar un recorrido.',
      hispanicOwnedBilingual: 'Propiedad hispana · Español e inglés',
      menuOpen: 'Abrir menú de navegación',
      menuClose: 'Cerrar menú de navegación',
      languageToggleAria: 'Cambiar el idioma del sitio web entre inglés y español',
    },
    nav: {
      home: 'Inicio',
      about: 'Sobre nosotros',
      services: 'Vida y servicios',
      life: 'La vida aquí',
      contact: 'Contacto',
      faq: 'Preguntas frecuentes',
      privacy: 'Política de privacidad',
      disclaimer: 'Aviso legal',
      accessibility: 'Accesibilidad',
    },
    home: {
      eyebrow: 'Tampa, Florida · Propiedad hispana · Español e inglés',
      heroTitle: 'Bienvenidos a Angelica Palms ALF',
      heroSubtitle:
        'Una comunidad cálida de vida asistida donde la dignidad, la comodidad y las conexiones significativas importan.',
      heroIdentityLine:
        'Orgullosamente de propiedad hispana, Angelica Palms ALF atiende a residentes y familias de habla hispana e inglesa en Tampa, Florida.',
      heroPrimaryCta: 'Contáctenos',
      heroSecondaryCta: 'Conozca nuestra comunidad',
      heroImageAlt:
        'Dos adultos mayores sonriendo mientras comparten té y conversan en un sillón color marfil en una sala luminosa de Florida con palmeras visibles por las ventanas.',
      welcomeEyebrow: 'Vida asistida residencial',
      welcomeTitle: 'Un lugar cálido donde sentirse en casa',
      welcomeIntro:
        'Angelica Palms ALF es un centro de vida asistida en Tampa, Florida, pensado en torno a un ambiente residencial cálido, lejos de un entorno clínico u hospitalario.',
      welcomeExplanation:
        'Las comunidades de vida asistida están diseñadas para adultos mayores que se benefician de un entorno residencial de apoyo, preservando siempre su dignidad personal, sus rutinas cotidianas y el vínculo cercano con sus seres queridos. Dado que cada persona tiene necesidades distintas, los servicios específicos y la elegibilidad de residencia siempre se conversan y confirman directamente con la administración.',
      welcomePillars: [
        {
          title: 'Respeto y dignidad',
          text: 'Cada residente es tratado como una persona única, honrando su historia, su ritmo diario y su privacidad.',
        },
        {
          title: 'Ambiente residencial acogedor',
          text: 'Un entorno tranquilo y hogareño centrado en el bienestar cotidiano, la calidez y la serenidad.',
        },
        {
          title: 'Individualidad y preferencias',
          text: 'Atención a las costumbres, los gustos personales y las tradiciones culturales que hacen que cada día se sienta familiar.',
        },
        {
          title: 'Comunicación clara con las familias',
          text: 'Diálogo abierto y respetuoso con los residentes y sus familias, tanto en español como en inglés.',
        },
      ],
      welcomeDisclaimerNote:
        'Los servicios específicos, el alojamiento y los requisitos de elegibilidad se confirman directamente con la administración de Angelica Palms ALF durante su consulta.',
      bilingualEyebrow: 'Comprensión cultural e idioma',
      bilingualTitle: 'De propiedad hispana y bilingüe para su tranquilidad',
      bilingualPrimaryText:
        'En Angelica Palms, creemos que todas las personas merecen sentirse bienvenidas, respetadas y comprendidas. Como centro de vida asistida bilingüe y de propiedad hispana, valoramos la diversidad cultural y la importancia de comunicarnos con las familias en el idioma en el que se sientan más cómodas.',
      bilingualMirrorLabel: 'In English',
      bilingualMirrorText:
        'At Angelica Palms, we believe everyone deserves to feel welcomed, respected, and understood. As a Hispanic-owned, bilingual assisted living facility, we value cultural diversity and the importance of communicating with families in the language they feel most comfortable using.',
      bilingualImageAlt:
        'Una mujer hispana mayor y su hija adulta sonriendo juntas mientras disfrutan un café en una sala residencial cálida e iluminada con plantas verdes.',
      faqPreviewEyebrow: 'Información útil',
      faqPreviewTitle: 'Preguntas frecuentes de las familias',
      faqPreviewSubtitle:
        'Respuestas claras y honestas para ayudarle a iniciar su conversación con Angelica Palms ALF.',
      faqViewAll: 'Ver todas las preguntas frecuentes',
      contactEyebrow: 'Comuníquese con nosotros en Tampa',
      contactTitle: 'Hable directamente con Angelica Palms ALF',
      contactSubtitle:
        'Ya sea que prefiera comunicarse en español o en inglés, con gusto recibimos sus consultas sobre nuestra comunidad de vida asistida en Tampa.',
      addressLabel: 'Dirección',
      phoneLabel: 'Teléfono',
      hoursLabel: 'Operación del centro',
      hoursValue: 'Abierto las 24 horas del día, los 7 días de la semana',
      hoursClarification:
        'La operación de 24 horas corresponde al funcionamiento continuo del centro. Llámenos para confirmar horarios de visita o coordinar una cita.',
    },
    about: {
      eyebrow: 'Sobre Angelica Palms ALF',
      title: 'Basados en la calidez, la dignidad y el respeto cultural',
      subtitle:
        'Angelica Palms ALF es un centro de vida asistida bilingüe y de propiedad hispana en Tampa, Florida, dedicado a ofrecer un ambiente residencial acogedor para adultos mayores y sus familias.',
      identityTitle: 'Quiénes somos',
      identityParagraphs: [
        'Elegir una comunidad de vida asistida es una decisión profundamente personal para cualquier familia. En Angelica Palms ALF, nuestra identidad se apoya en la hospitalidad, la comunicación honesta y el respeto por la individualidad de cada residente.',
        'Como centro de vida asistida de propiedad hispana en Tampa, damos la bienvenida a familias de todos los orígenes y entendemos lo importante que es expresarse en el idioma con el que uno se siente en confianza, ya sea español o inglés. Cuando los residentes y sus seres queridos se sienten verdaderamente comprendidos, cada conversación brinda mayor calma y tranquilidad.',
      ],
      valuesEyebrow: 'Nuestra filosofía',
      valuesTitle: 'Principios que guían la vida en Angelica Palms',
      values: [
        {
          number: '01',
          title: 'Hospitalidad acogedora',
          description:
            'Buscamos ofrecer un entorno residencial tranquilo, ordenado y cálido, lejos de la frialdad institucional.',
        },
        {
          number: '02',
          title: 'Respeto y dignidad',
          description:
            'Cada trato parte de la paciencia, la cortesía y el cuidado por la dignidad y la privacidad de cada residente.',
        },
        {
          number: '03',
          title: 'Individualidad',
          description:
            'Cada residente es único. Valoramos las rutinas personales y los pequeños detalles que hacen que un espacio se sienta como hogar.',
        },
        {
          number: '04',
          title: 'Comprensión cultural',
          description:
            'Como comunidad de propiedad hispana, apreciamos las tradiciones culturales, la cercanía y la diversidad de las familias en Tampa.',
        },
        {
          number: '05',
          title: 'Comunicación bilingüe',
          description:
            'Las familias y los residentes pueden comunicarse con comodidad en español o en inglés desde el primer contacto.',
        },
        {
          number: '06',
          title: 'Vínculos familiares',
          description:
            'Reconocemos el papel fundamental de la familia y promovemos una comunicación constante y respetuosa con los seres queridos.',
        },
      ],
      ownerNoteEyebrow: 'Mensaje de bienvenida',
      ownerNoteTitle: 'De nuestra familia a la suya',
      ownerNoteBody:
        'Sabemos cuánta confianza implica buscar una comunidad de vida asistida para un ser querido. Ya sea que esté comenzando a informarse o desee hablar directamente con nosotros, recibimos con gusto su llamada en español o en inglés para responder cada pregunta con honestidad y calidez.',
      ownerNoteSubtext: 'Angelica Palms ALF · Tampa, Florida',
      imageAlt:
        'Un patio residencial sombreado en Tampa con palmeras verdes, piso de piedra y cómodos sillones de mimbre bajo la luz cálida de la mañana.',
      ctaTitle: '¿Desea conocer más?',
      ctaText:
        'Comuníquese directamente con Angelica Palms ALF por teléfono, correo electrónico o mediante nuestro formulario para hablar con la administración en español o en inglés.',
    },
    services: {
      eyebrow: 'Vida y servicios',
      title: 'Cómo funciona la vida asistida en Angelica Palms ALF',
      subtitle:
        'Orientación clara y transparente sobre la vida asistida residencial y las principales áreas que las familias consultan directamente con la administración.',
      overviewTitle: 'Qué ofrece un centro de vida asistida',
      overviewParagraphs: [
        'Un centro de vida asistida (ALF, por sus siglas en inglés) ofrece un entorno residencial para adultos mayores que se benefician de apoyo en la vida cotidiana dentro de una comunidad hogareña, en lugar de un hospital o una clínica médica.',
        'En Angelica Palms ALF creemos que las familias merecen respuestas precisas y personalizadas. Debido a que los servicios y la elegibilidad dependen de las necesidades individuales y de las regulaciones vigentes en Florida, le invitamos a confirmar directamente con la administración los servicios actuales.',
      ],
      eligibilityTitle: 'Necesidades individuales, elegibilidad y regulaciones',
      eligibilityText:
        'Los servicios disponibles y la elegibilidad de residencia dependen de las necesidades individuales de cada persona, las regulaciones vigentes de vida asistida en Florida y las capacidades y autorizaciones de licencia del centro.',
      authorizationNotice:
        'Angelica Palms ALF es un centro de vida asistida, no un hospital ni un centro de enfermería especializada. No se ofrecen servicios de enfermería especializada, cuidado especializado de memoria ni tratamientos médicos salvo autorización específica confirmada por la administración.',
      guidanceTitle: 'Confirmación directa de servicios',
      guidanceIntro:
        'Las siguientes categorías reúnen áreas frecuentes de la vida asistida sobre las cuales suelen consultar las familias. La disponibilidad y el alcance específico de cada una se confirman directamente con la administración de Angelica Palms ALF.',
      categoriesHeading: 'Áreas de vida residencial y apoyo',
      categories: [
        {
          id: 'personal-care',
          number: '01',
          title: 'Cuidado personal',
          summary:
            'El apoyo personal no médico varía según las necesidades de cada residente y el alcance de la licencia del centro.',
          confirmationNote:
            'Llame al (813) 495-0645 para confirmar las opciones actuales de cuidado personal.',
        },
        {
          id: 'adl-assistance',
          number: '02',
          title: 'Actividades de la vida diaria',
          summary:
            'La asistencia en la vida cotidiana se evalúa de forma individual de acuerdo con las rutinas y capacidades personales.',
          confirmationNote:
            'Converse con la administración sobre el apoyo diario disponible.',
        },
        {
          id: 'medication',
          number: '03',
          title: 'Asistencia relacionada con medicamentos',
          summary:
            'Cualquier apoyo relacionado con medicamentos se brinda estrictamente conforme a las autorizaciones vigentes en Florida.',
          confirmationNote:
            'Consulte directamente con la administración las opciones permitidas.',
        },
        {
          id: 'meals-dietary',
          number: '04',
          title: 'Comidas y preferencias dietéticas',
          summary:
            'La alimentación diaria y las consideraciones dietéticas se conversan directamente con cada familia.',
          confirmationNote:
            'Pregunte a la administración sobre horarios de comidas y preferencias dietéticas.',
        },
        {
          id: 'housekeeping-laundry',
          number: '05',
          title: 'Limpieza y lavandería',
          summary:
            'Los detalles sobre limpieza residencial, ropa de cama y lavandería personal son informados directamente por la administración.',
          confirmationNote:
            'Confirme la frecuencia y el alcance durante su consulta.',
        },
        {
          id: 'transportation',
          number: '06',
          title: 'Transporte',
          summary:
            'La disponibilidad de transporte local o la coordinación con opciones externas depende de los acuerdos vigentes del centro.',
          confirmationNote:
            'Verifique directamente con la administración las opciones de transporte.',
        },
        {
          id: 'social-recreation',
          number: '07',
          title: 'Actividades sociales y recreativas',
          summary:
            'La convivencia diaria y los momentos sociales fortalecen el bienestar, la calidez y el sentido de pertenencia.',
          confirmationNote:
            'Consulte con la administración las actividades y encuentros actuales.',
        },
        {
          id: 'special-accommodations',
          number: '08',
          title: 'Adaptaciones especiales',
          summary:
            'Las adaptaciones individuales se evalúan caso por caso de acuerdo con la normativa de vida asistida en Florida.',
          confirmationNote:
            'Contáctenos para conversar sobre necesidades personales o de accesibilidad.',
        },
        {
          id: 'additional-services',
          number: '09',
          title: 'Servicios adicionales',
          summary:
            'Cualquier servicio opcional o arreglo complementario se explica siempre con total claridad antes de la admisión.',
          confirmationNote:
            'Llame al (813) 495-0645 para consultar sobre servicios adicionales.',
        },
      ],
      contactPromptTitle: '¿Tiene preguntas sobre servicios actuales o elegibilidad?',
      contactPromptText: `Llámenos al ${BUSINESS.phoneDisplay}, escriba a ${BUSINESS.email} o envíe una consulta general para recibir información actualizada y precisa directamente de la administración.`,
    },
    life: {
      eyebrow: 'La vida en Angelica Palms',
      title: 'Un ambiente residencial cálido y tranquilo',
      subtitle:
        'Inspirado en la serenidad cotidiana, la calidez costera y el trato cercano. Comuníquese con nosotros para conocer los alojamientos actuales y consultar sobre una visita.',
      areas: [
        {
          id: 'common-living',
          number: '01',
          title: 'Áreas comunes',
          description:
            'Los espacios comunes en una comunidad residencial ofrecen lugares acogedores para descansar, conversar con vecinos y disfrutar momentos tranquilos durante el día.',
          detailNote:
            'Comuníquese con la administración para conocer nuestros espacios compartidos en una visita personal.',
          imageKey: 'heroLiving',
          imageAlt:
            'Dos adultos mayores sonriendo y tomando té en un sofá de lino marfil en una sala luminosa de Florida con palmeras verdes en el exterior.',
        },
        {
          id: 'accommodations',
          number: '02',
          title: 'Alojamiento para residentes',
          description:
            'Las habitaciones residenciales están pensadas para ofrecer privacidad, descanso y un espacio personal que se sienta familiar y reconfortante.',
          detailNote:
            'Consulte con la administración la disponibilidad de habitaciones, su distribución y las pautas de personalización.',
          imageKey: 'residentSuite',
          imageAlt:
            'Un dormitorio residencial luminoso con ropa de cama en tonos marfil y verde salvia, mesas de madera cálida, sillón de lectura junto a la ventana y palmeras al exterior.',
        },
        {
          id: 'dining-areas',
          number: '03',
          title: 'Espacios de comedor',
          description:
            'La hora de la comida aporta ritmo, bienestar y conversación sin prisas en un entorno hogareño y agradable.',
          detailNote:
            'Pregunte a la administración sobre horarios de comidas y consideraciones dietéticas durante su consulta.',
          imageKey: 'diningWarm',
          imageAlt:
            'Un comedor residencial luminoso de Florida con mesa de madera, flores blancas, persianas blancas y una palmera verde interior.',
        },
        {
          id: 'outdoor-spaces',
          number: '04',
          title: 'Espacios al aire libre',
          description:
            'La luz natural del sol y la brisa suave de Tampa inspiran una sensibilidad costera tranquila que invita a disfrutar momentos de paz.',
          detailNote:
            'Consulte con la administración sobre los espacios exteriores y los detalles de accesibilidad durante su visita.',
          imageKey: 'patioCourtyard',
          imageAlt:
            'Un patio residencial sereno en Tampa sombreado por una pérgola de madera con sillones de mimbre, palmeras frondosas y luz solar sobre piso de piedra.',
        },
        {
          id: 'activities-social',
          number: '05',
          title: 'Actividades y oportunidades sociales',
          description:
            'Las conversaciones cotidianas, la música, los pasatiempos y las tradiciones culturales compartidas cultivan un verdadero sentido de comunidad.',
          detailNote:
            'Llame al (813) 495-0645 para conocer las actividades sociales y recreativas vigentes.',
        },
        {
          id: 'family-visits',
          number: '06',
          title: 'Conexiones familiares y visitas',
          description:
            'Mantener el vínculo cercano con la familia es esencial para el bienestar de cada residente. Brindamos atención bilingüe y animamos a llamar previamente para coordinar visitas.',
          detailNote:
            'Comuníquese directamente con la administración para confirmar horarios de visita y recorridos. La operación continua las 24 horas, los 7 días de la semana, es independiente de los horarios de visita.',
          imageKey: 'familyVisit',
          imageAlt:
            'Una madre hispana mayor y su hija adulta sentadas juntas en un sillón marfil en una sala soleada, sonriendo mientras comparten café.',
        },
      ],
      visitCtaTitle: 'Conozca nuestra comunidad en Tampa en persona',
      visitCtaText:
        'Una visita personal es la mejor manera de conocer Angelica Palms ALF. Contáctenos en español o en inglés para consultar sobre una visita.',
    },
    contact: {
      eyebrow: 'Contacto · Angelica Palms ALF',
      title: 'Estamos aquí para responder sus preguntas',
      subtitle:
        'Comuníquese por teléfono, envíenos un correo electrónico o complete el formulario de consulta general a continuación. Con gusto le atendemos en español o en inglés.',
      detailsHeading: 'Información del centro',
      addressLabel: 'Dirección',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo electrónico',
      emailHelperNote:
        'Escríbanos para consultas generales o llame al (813) 495-0645 para atención inmediata en español o en inglés.',
      hoursLabel: 'Disponibilidad de operación',
      hoursValue: 'Abierto las 24 horas del día, los 7 días de la semana',
      hoursNote:
        'La disponibilidad las 24 horas, los 7 días de la semana, corresponde a la operación continua del centro y no indica horarios libres de visita. Llame para confirmar horarios de visita o programar un recorrido.',
      mapHeading: 'Ubicación en Tampa, Florida',
      mapIframeTitle: 'Mapa de ubicación de 3227 Palmetto St, Tampa, FL — Angelica Palms ALF',
      formHeading: 'Enviar una consulta general',
      formIntro:
        'Complete el formulario e indíquenos si prefiere atención en español o en inglés y cómo desea que nos comuniquemos con usted.',
      sensitiveInfoNotice:
        'Por favor, no envíe información médica confidencial, diagnósticos, números de Seguro Social, información financiera ni otros datos personales sensibles a través de este formulario.',
      fields: {
        fullName: 'Nombre completo',
        fullNamePlaceholder: 'Su nombre completo',
        phone: 'Número de teléfono',
        phonePlaceholder: '(813) 000-0000',
        email: 'Correo electrónico',
        emailPlaceholder: 'nombre@ejemplo.com',
        preferredLanguage: 'Idioma de preferencia',
        langEnglish: 'English (Inglés)',
        langSpanish: 'Español',
        preferredContactMethod: 'Medio de contacto preferido',
        methodPhone: 'Llamada telefónica',
        methodEmail: 'Correo electrónico',
        methodEither: 'Teléfono o correo electrónico',
        message: 'Mensaje general',
        messagePlaceholder:
          'Comparta sus preguntas generales sobre Angelica Palms ALF, solicite información o pida coordinar una conversación con la administración.',
        consentLabel:
          'Autorizo a la administración de Angelica Palms ALF a comunicarse conmigo utilizando los datos proporcionados para responder a mi consulta.',
        submitButton: 'Enviar consulta general',
        submittingButton: 'Enviando consulta…',
        requiredIndicator: 'Obligatorio',
      },
      errors: {
        fullNameRequired: 'Por favor, ingrese su nombre completo.',
        phoneInvalid: 'Por favor, ingrese un número de teléfono válido de 10 dígitos.',
        emailInvalid: 'Por favor, ingrese una dirección de correo electrónico válida.',
        messageRequired: 'Por favor, escriba un mensaje general breve (al menos 10 caracteres).',
        consentRequired:
          'Por favor, marque la casilla de autorización para que la administración pueda contactarle.',
        genericSubmitError: `No pudimos enviar su consulta en este momento. Por favor, escriba a ${BUSINESS.email} o llámenos directamente al ${BUSINESS.phoneDisplay}.`,
        rateLimited: `Demasiados envíos en poco tiempo. Espere unos minutos, escriba a ${BUSINESS.email} o llame al ${BUSINESS.phoneDisplay}.`,
      },
      confirmation: {
        deliveredTitle: 'Gracias — su consulta ha sido enviada',
        deliveredBody: `Hemos recibido su consulta general y la enviamos a la administración de Angelica Palms ALF a ${BUSINESS.email}. Si necesita atención inmediata, llámenos al ${BUSINESS.phoneDisplay}.`,
        pendingConfigTitle: 'Consulta revisada — escríbanos o llámenos directamente',
        pendingConfigBody: `Su consulta superó todas las validaciones del formulario, pero el envío automático a ${BUSINESS.email} todavía no está conectado en este servidor. Para garantizar una respuesta oportuna en español o en inglés, escriba directamente a ${BUSINESS.email} o llame a Angelica Palms ALF al ${BUSINESS.phoneDisplay}.`,
        pendingConfigCallPrompt: `Llamar al ${BUSINESS.phoneDisplay}`,
        referenceLabel: 'Número de referencia',
        sendAnother: 'Enviar otra consulta',
      },
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Respuestas claras para residentes y familias',
      subtitle:
        'Orientación transparente sobre la vida asistida y Angelica Palms ALF en Tampa, Florida.',
      generalNote: `Para conocer disponibilidad actual, requisitos de admisión, tarifas, horarios de visita o servicios específicos, comuníquese directamente al ${BUSINESS.phoneDisplay} o escriba a ${BUSINESS.email}.`,
      items: [
        {
          id: 'what-is-alf',
          question: '¿Qué es un centro de vida asistida?',
          answer:
            'Un centro de vida asistida (ALF) es un entorno residencial para adultos mayores que se benefician de apoyo en sus actividades diarias, manteniendo su dignidad, su privacidad y un ambiente hogareño. A diferencia de un hospital o un centro de enfermería especializada, se enfoca en la vida residencial cotidiana dentro del alcance de su licencia estatal.',
        },
        {
          id: 'how-to-inquire',
          question: '¿Cómo puedo pedir información sobre residencia?',
          answer: `Puede llamar directamente a Angelica Palms ALF al ${BUSINESS.phoneDisplay}, escribir a ${BUSINESS.email} o enviar una consulta general desde nuestra página de Contacto. La administración le orientará en español o en inglés.`,
        },
        {
          id: 'schedule-tour',
          question: '¿Pueden las familias programar un recorrido?',
          answer:
            'Invitamos a las familias a llamar a Angelica Palms ALF al (813) 495-0645 para consultar sobre visitas en persona y confirmar los horarios disponibles para recorridos.',
        },
        {
          id: 'what-services',
          question: '¿Qué servicios ofrece Angelica Palms?',
          answer:
            'Los servicios dependen de la oferta vigente del centro, las necesidades individuales de cada residente y las autorizaciones de su licencia en Florida. Consulte nuestra página de Vida y servicios y comuníquese directamente al (813) 495-0645 para confirmar los servicios disponibles.',
        },
        {
          id: 'eligibility',
          question: '¿Cómo se determina la elegibilidad para residir?',
          answer:
            'La elegibilidad se evalúa de manera individual según las necesidades del residente potencial, las regulaciones de vida asistida de Florida, las evaluaciones requeridas y la capacidad autorizada del centro. Comuníquese directamente con la administración para consultar sobre evaluaciones, disponibilidad y arreglos de pago.',
        },
        {
          id: 'spanish-communication',
          question: '¿Puedo comunicarme con el centro en español?',
          answer:
            'Sí. Angelica Palms ALF es un centro de propiedad hispana y brinda atención tanto en español como en inglés. Puede llamarnos, escribirnos o enviarnos su consulta en el idioma que prefiera.',
        },
        {
          id: 'open-24-hours',
          question: '¿Angelica Palms está abierto las 24 horas?',
          answer:
            'Sí, Angelica Palms ALF opera las 24 horas del día, los 7 días de la semana. Tenga en cuenta que la operación continua de 24 horas es distinta a los horarios de visita o a las citas para recorridos; llame a la administración para confirmar la política de visitas.',
        },
        {
          id: 'how-to-contact',
          question: '¿Cómo puedo contactar al centro?',
          answer: `Puede llamarnos al ${BUSINESS.phoneDisplay}, escribirnos a ${BUSINESS.email}, visitar nuestra ubicación en ${BUSINESS.address}, o enviarnos un mensaje general mediante la página de Contacto de este sitio web.`,
        },
      ],
      stillHaveQuestionsTitle: '¿Tiene alguna otra pregunta?',
      stillHaveQuestionsText: `Hable directamente con Angelica Palms ALF en español o en inglés al ${BUSINESS.phoneDisplay}, o escriba a ${BUSINESS.email}.`,
    },
    privacy: {
      eyebrow: 'Legal y privacidad',
      title: 'Política de privacidad',
      intro:
        'Angelica Palms ALF respeta la privacidad de los residentes potenciales, las familias y los visitantes de este sitio web. Esta Política de privacidad explica qué información puede recopilarse y cómo se maneja.',
      hipaaNotice:
        'Aviso importante: Este sitio web y su formulario de contacto general están destinados únicamente a consultas generales, no al envío de expedientes médicos confidenciales ni información médica protegida. Angelica Palms ALF no presenta este formulario público como un portal médico cubierto por HIPAA.',
      sections: [
        {
          heading: '1. Información que recopilamos',
          paragraphs: [
            'Cuando usted envía voluntariamente nuestro formulario de contacto, recopilamos únicamente los datos que proporciona: nombre completo, número de teléfono, correo electrónico, idioma preferido (español o inglés), medio de contacto preferido, mensaje general y su autorización para contactarle.',
            'Por favor, no envíe información médica confidencial, diagnósticos, números de Seguro Social, datos financieros ni otra información personal sensible mediante este sitio web.',
          ],
        },
        {
          heading: '2. Cómo utilizamos las consultas de contacto',
          paragraphs: [
            'La información enviada mediante el formulario se utiliza exclusivamente para responder a su consulta, comunicarnos en su idioma preferido, brindarle información general sobre Angelica Palms ALF o coordinar una conversación de seguimiento.',
            'No vendemos su información personal de contacto a terceros.',
          ],
        },
        {
          heading: '3. Proveedores de servicios externos',
          paragraphs: [
            'Este sitio web puede apoyarse en servicios de alojamiento web, envío de correo electrónico o mapas integrados para funcionar adecuadamente. Cualquier servicio utilizado para transmitir consultas procesa sus datos únicamente para entregar su mensaje a la administración.',
          ],
        },
        {
          heading: '4. Cookies y preferencias del navegador',
          paragraphs: [
            'Este sitio web no instala cookies publicitarias ni rastreadores comerciales de terceros. Su selección de idioma (español o inglés) puede guardarse localmente en su navegador para mantener su preferencia mientras navega.',
          ],
        },
        {
          heading: '5. Retención de datos',
          paragraphs: [
            'Los datos de las consultas se conservan solo durante el tiempo razonablemente necesario para atender su solicitud, llevar registros básicos de contacto o cumplir con obligaciones legales aplicables.',
          ],
        },
        {
          heading: '6. Prácticas de seguridad',
          paragraphs: [
            'Este sitio utiliza cifrado HTTPS en tránsito, validación de formularios y protección contra correo no deseado. Sin embargo, ninguna transmisión por internet puede garantizar una seguridad absoluta, por lo que pedimos no enviar datos médicos o financieros sensibles en línea.',
          ],
        },
        {
          heading: '7. Contacto sobre privacidad',
          paragraphs: [
            `Si tiene preguntas sobre esta Política de privacidad o desea solicitar la actualización o eliminación de una consulta enviada en el sitio, comuníquese con Angelica Palms ALF al ${BUSINESS.phoneDisplay}, por correo electrónico a ${BUSINESS.email} o por correo postal a ${BUSINESS.address}.`,
          ],
        },
      ],
    },
    disclaimer: {
      eyebrow: 'Información legal y regulatoria',
      title: 'Aviso legal del sitio web',
      intro:
        'Por favor, lea los siguientes avisos importantes sobre la información presentada en el sitio web de Angelica Palms ALF.',
      sections: [
        {
          heading: '1. Solo con fines informativos',
          paragraphs: [
            'Todo el contenido de este sitio web se ofrece con fines informativos generales para presentar Angelica Palms ALF a residentes potenciales y sus familias.',
          ],
        },
        {
          heading: '2. No sustituye una visita en persona ni una evaluación individual',
          paragraphs: [
            'Las descripciones y fotografías de este sitio no reemplazan una visita presencial al centro, una conversación directa con la administración ni una evaluación individual realizada conforme a las regulaciones de vida asistida de Florida.',
          ],
        },
        {
          heading: '3. Servicios, disponibilidad y elegibilidad deben confirmarse directamente',
          paragraphs: [
            'Los servicios actuales, la disponibilidad de espacios, las tarifas, los horarios de visita, las opciones de pago y la elegibilidad de residencia están sujetos a cambios y deben confirmarse directamente con la administración de Angelica Palms ALF. Nada en este sitio constituye una promesa ni una garantía de admisión.',
          ],
        },
        {
          heading: '4. No constituye asesoramiento médico ni garantiza resultados',
          paragraphs: [
            'Ningún contenido de este sitio constituye consejo médico, de enfermería, legal ni financiero. Consulte siempre a un médico o profesional de la salud calificado respecto a cualquier condición médica. No se promete ni se garantiza ningún resultado médico o individual.',
          ],
        },
        {
          heading: '5. Alcance del centro y aviso sobre fotografías',
          paragraphs: [
            `Angelica Palms ALF es un centro de vida asistida (Licencia de Florida N.º ${BUSINESS.licensePlaceholderEs}). No es un hospital ni un centro de enfermería especializada. Algunas fotografías mostradas en este sitio son imágenes residenciales representativas utilizadas con fines de presentación visual general.`,
          ],
        },
      ],
    },
    accessibility: {
      eyebrow: 'Accesibilidad del sitio web',
      title: 'Declaración de accesibilidad',
      intro:
        'Angelica Palms ALF se compromete a ofrecer un sitio web acogedor, legible y fácil de navegar para adultos mayores, familiares cuidadores y personas que utilizan tecnologías de asistencia.',
      measuresHeading: 'Prácticas de accesibilidad incorporadas',
      measures: [
        'Tipografía clara con alto contraste y espaciado generoso para facilitar la lectura.',
        'Navegación completa por teclado con indicadores visibles de enfoque en menús, enlaces y formularios.',
        'Estructura semántica HTML y textos alternativos descriptivos en las fotografías.',
        'Formularios de contacto accesibles con etiquetas claras, mensajes de error explícitos e indicadores que no dependen solo del color.',
        'Experiencia completamente bilingüe en español e inglés sin perder la página actual.',
        'Diseño adaptable a computadoras, tabletas y teléfonos móviles, respetando la preferencia de movimiento reducido.',
      ],
      feedbackHeading: '¿Necesita ayuda o desea reportar un inconveniente?',
      feedbackText: `Si tiene alguna dificultad para utilizar este sitio web o prefiere recibir la información directamente por teléfono o correo electrónico, llame a Angelica Palms ALF al ${BUSINESS.phoneDisplay} o escriba a ${BUSINESS.email} (español o inglés).`,
    },
    footer: {
      tagline:
        'Una comunidad acogedora de vida asistida, bilingüe y de propiedad hispana en Tampa, Florida.',
      navigationHeading: 'Explorar',
      legalHeading: 'Información y legal',
      contactHeading: 'Contacto',
      licenseDisclosure: `Centro de Vida Asistida | Licencia de Florida N.º ${BUSINESS.licensePlaceholderEs}`,
      hoursLine: 'Abierto las 24 horas del día, los 7 días de la semana (operación del centro)',
      photoNotice:
        'Se utilizan fotografías residenciales representativas para fines de presentación visual general. Comuníquese directamente con la administración para confirmar servicios, alojamientos y horarios de visita.',
      copyright: `© ${new Date().getFullYear()} Angelica Palms ALF. Todos los derechos reservados.`,
    },
  },
};
