export const languages = {
  sv: 'Svenska',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'sv';

/**
 * UI strings. Swedish is the source of truth; English must contain the same keys
 * (enforced by the `satisfies` below).
 */
const sv = {
  'site.tagline': 'Digitala lösningar som håller',
  'site.skipToContent': 'Hoppa till innehållet',

  'nav.home': 'Hem',
  'nav.news': 'Nyheter',
  'nav.projects': 'Projekt',
  'nav.about': 'Om oss',
  'nav.contact': 'Kontakt',
  'nav.brand': 'Grafisk profil',
  'nav.menu': 'Meny',
  'nav.closeMenu': 'Stäng meny',
  'nav.language': 'Språk',

  'home.meta.title': 'Digvo AB – Digitala lösningar som håller',
  'home.meta.description':
    'Digvo AB bygger digitala produkter och tjänster för företag som vill växa.',
  'home.hero.eyebrow': 'Digvo AB',
  'home.hero.title': 'Vi bygger digitala lösningar som håller över tid',
  'home.hero.lead':
    'Från idé till lansering – vi hjälper företag att utveckla hållbara, användarvänliga och skalbara digitala produkter.',
  'home.hero.ctaPrimary': 'Se våra projekt',
  'home.hero.ctaSecondary': 'Kontakta oss',
  'home.latestNews': 'Senaste nytt',
  'home.allNews': 'Alla nyheter',
  'home.featuredProjects': 'Utvalda projekt',
  'home.allProjects': 'Alla projekt',

  'news.meta.title': 'Nyheter',
  'news.meta.description': 'Nyheter och uppdateringar från Digvo AB.',
  'news.title': 'Nyheter',
  'news.lead': 'Det senaste från oss på Digvo.',
  'news.empty': 'Inga nyheter ännu.',
  'news.back': 'Tillbaka till nyheter',
  'news.readMore': 'Läs mer',

  'projects.meta.title': 'Projekt',
  'projects.meta.description': 'Ett urval av projekt som Digvo AB har genomfört.',
  'projects.title': 'Projekt',
  'projects.lead': 'Ett urval av det vi har byggt tillsammans med våra kunder.',
  'projects.empty': 'Inga projekt ännu.',
  'projects.back': 'Tillbaka till projekt',
  'projects.client': 'Kund',
  'projects.year': 'År',
  'projects.services': 'Tjänster',
  'projects.viewProject': 'Visa projekt',

  'about.meta.title': 'Om oss',
  'about.meta.description': 'Lär känna Digvo AB – vilka vi är och vad vi tror på.',
  'about.title': 'Om Digvo',
  'about.lead':
    'Vi är ett litet, erfaret team som tror på enkla lösningar, tydlig kommunikation och långsiktiga relationer.',
  'about.storyTitle': 'Vår historia',
  'about.story':
    'Digvo AB grundades med en enkel idé: att digital utveckling ska vara begriplig, ärlig och skapa verkligt värde. Vi arbetar nära våra kunder genom hela processen – från de första skisserna till drift och vidareutveckling.',
  'about.valuesTitle': 'Våra värderingar',
  'about.value1.title': 'Enkelhet',
  'about.value1.text': 'Vi löser rätt problem på enklaste möjliga sätt.',
  'about.value2.title': 'Kvalitet',
  'about.value2.text': 'Vi bygger för att det ska hålla – idag och om fem år.',
  'about.value3.title': 'Transparens',
  'about.value3.text': 'Öppen dialog, tydliga estimat och inga överraskningar.',

  'contact.meta.title': 'Kontakt',
  'contact.meta.description': 'Kontakta Digvo AB – vi hörs gärna.',
  'contact.title': 'Kontakta oss',
  'contact.lead':
    'Har du ett projekt i tankarna eller bara en fråga? Hör av dig – vi svarar snabbt.',
  'contact.email': 'E-post',
  'contact.phone': 'Telefon',
  'contact.address': 'Adress',
  'contact.orgNr': 'Organisationsnummer',
  'contact.cta': 'Skicka ett mejl',
  'contact.mailSubject': 'Förfrågan via digvo.se',

  'brand.meta.title': 'Grafisk profil',
  'brand.meta.description': 'Digvo AB:s grafiska profil – färger, typografi och logotyp.',
  'brand.title': 'Grafisk profil',
  'brand.lead':
    'Riktlinjer för hur Digvo presenteras visuellt. Följ dem för att vårt varumärke ska kännas igen och upplevas konsekvent.',
  'brand.placeholder': 'Platshållare – den grafiska profilen är under arbete.',
  'brand.logo': 'Logotyp',
  'brand.logoDo': 'Gör så här',
  'brand.logoDont': 'Undvik',
  'brand.colors': 'Färger',
  'brand.colorsLead': 'Klicka på en färg för att kopiera dess hex-värde.',
  'brand.copied': 'Kopierad!',
  'brand.typography': 'Typografi',
  'brand.spacing': 'Avstånd och former',
  'brand.imagery': 'Bildspråk',
  'brand.tone': 'Tonalitet',

  'footer.rights': 'Alla rättigheter förbehållna.',
  'footer.navigation': 'Navigering',
  'footer.contact': 'Kontakt',

  'notFound.title': 'Sidan hittades inte',
  'notFound.text': 'Sidan du letar efter finns inte eller har flyttats.',
  'notFound.back': 'Till startsidan',

  'common.publishedOn': 'Publicerad',
  'common.inOtherLanguage': 'In English',
} as const;

export type UiKey = keyof typeof sv;

const en = {
  'site.tagline': 'Digital solutions that last',
  'site.skipToContent': 'Skip to content',

  'nav.home': 'Home',
  'nav.news': 'News',
  'nav.projects': 'Projects',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.brand': 'Brand guidelines',
  'nav.menu': 'Menu',
  'nav.closeMenu': 'Close menu',
  'nav.language': 'Language',

  'home.meta.title': 'Digvo AB – Digital solutions that last',
  'home.meta.description':
    'Digvo AB builds digital products and services for companies that want to grow.',
  'home.hero.eyebrow': 'Digvo AB',
  'home.hero.title': 'We build digital solutions that stand the test of time',
  'home.hero.lead':
    'From idea to launch – we help companies develop sustainable, user-friendly and scalable digital products.',
  'home.hero.ctaPrimary': 'See our projects',
  'home.hero.ctaSecondary': 'Get in touch',
  'home.latestNews': 'Latest news',
  'home.allNews': 'All news',
  'home.featuredProjects': 'Featured projects',
  'home.allProjects': 'All projects',

  'news.meta.title': 'News',
  'news.meta.description': 'News and updates from Digvo AB.',
  'news.title': 'News',
  'news.lead': 'The latest from us at Digvo.',
  'news.empty': 'No news yet.',
  'news.back': 'Back to news',
  'news.readMore': 'Read more',

  'projects.meta.title': 'Projects',
  'projects.meta.description': 'A selection of projects delivered by Digvo AB.',
  'projects.title': 'Projects',
  'projects.lead': 'A selection of what we have built together with our clients.',
  'projects.empty': 'No projects yet.',
  'projects.back': 'Back to projects',
  'projects.client': 'Client',
  'projects.year': 'Year',
  'projects.services': 'Services',
  'projects.viewProject': 'View project',

  'about.meta.title': 'About',
  'about.meta.description': 'Get to know Digvo AB – who we are and what we believe in.',
  'about.title': 'About Digvo',
  'about.lead':
    'We are a small, experienced team that believes in simple solutions, clear communication and long-term relationships.',
  'about.storyTitle': 'Our story',
  'about.story':
    'Digvo AB was founded on a simple idea: digital development should be understandable, honest and create real value. We work closely with our clients throughout the whole process – from the first sketches to operations and further development.',
  'about.valuesTitle': 'Our values',
  'about.value1.title': 'Simplicity',
  'about.value1.text': 'We solve the right problem in the simplest possible way.',
  'about.value2.title': 'Quality',
  'about.value2.text': 'We build things to last – today and five years from now.',
  'about.value3.title': 'Transparency',
  'about.value3.text': 'Open dialogue, clear estimates and no surprises.',

  'contact.meta.title': 'Contact',
  'contact.meta.description': 'Contact Digvo AB – we would love to hear from you.',
  'contact.title': 'Contact us',
  'contact.lead': 'Have a project in mind or just a question? Get in touch – we reply quickly.',
  'contact.email': 'Email',
  'contact.phone': 'Phone',
  'contact.address': 'Address',
  'contact.orgNr': 'Company reg. no.',
  'contact.cta': 'Send an email',
  'contact.mailSubject': 'Enquiry via digvo.se',

  'brand.meta.title': 'Brand guidelines',
  'brand.meta.description': 'Digvo AB brand guidelines – colours, typography and logo.',
  'brand.title': 'Brand guidelines',
  'brand.lead':
    'Guidelines for how Digvo is presented visually. Follow them so that our brand is recognisable and consistent.',
  'brand.placeholder': 'Placeholder – the graphical profile is a work in progress.',
  'brand.logo': 'Logo',
  'brand.logoDo': 'Do',
  'brand.logoDont': "Don't",
  'brand.colors': 'Colours',
  'brand.colorsLead': 'Click a colour to copy its hex value.',
  'brand.copied': 'Copied!',
  'brand.typography': 'Typography',
  'brand.spacing': 'Spacing and shape',
  'brand.imagery': 'Imagery',
  'brand.tone': 'Tone of voice',

  'footer.rights': 'All rights reserved.',
  'footer.navigation': 'Navigation',
  'footer.contact': 'Contact',

  'notFound.title': 'Page not found',
  'notFound.text': 'The page you are looking for does not exist or has been moved.',
  'notFound.back': 'Back to home',

  'common.publishedOn': 'Published',
  'common.inOtherLanguage': 'På svenska',
} as const satisfies Record<UiKey, string>;

export const ui: Record<Lang, Record<UiKey, string>> = { sv, en };
