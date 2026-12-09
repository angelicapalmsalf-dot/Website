export type Language = 'en' | 'es';

export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'life'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'disclaimer'
  | 'accessibility';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  life: '/life',
  contact: '/contact',
  faq: '/faq',
  privacy: '/privacy',
  disclaimer: '/disclaimer',
  accessibility: '/accessibility',
};

export function pathToRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entries = Object.entries(ROUTE_PATHS) as [PageRoute, string][];
  const matched = entries.find(([, path]) => path === clean);
  return matched ? matched[0] : 'home';
}

export const BUSINESS = {
  name: 'Angelica Palms ALF',
  typeEn: 'Assisted Living Facility',
  typeEs: 'Centro de Vida Asistida',
  address: '3227 Palmetto St, Tampa, FL',
  cityState: 'Tampa, Florida',
  phoneDisplay: '(813) 495-0645',
  phoneHref: 'tel:+18134950645',
  email: 'angelicapalmsalf@gmail.com',
  emailHref: 'mailto:angelicapalmsalf@gmail.com',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=3227+Palmetto+St%2C+Tampa%2C+FL',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=3227+Palmetto+St,+Tampa,+FL&t=&z=15&ie=UTF8&iwloc=&output=embed',
  licensePlaceholderEn: '[INSERT VERIFIED LICENSE NUMBER]',
  licensePlaceholderEs: '[INSERTAR NÚMERO DE LICENCIA VERIFICADO]',
} as const;

export const SITE_IMAGES = {
  heroLiving: '/src/assets/images/hero_sunlit_living_1796825834061.jpg',
  diningWarm: '/src/assets/images/community_dining_warm_1796825861409.jpg',
  patioCourtyard: '/src/assets/images/patio_palm_courtyard_1796825892360.jpg',
  residentSuite: '/src/assets/images/resident_suite_bedroom_1796825861177.jpg',
  familyVisit: '/src/assets/images/family_visit_conversation_1796825823399.jpg',
} as const;
