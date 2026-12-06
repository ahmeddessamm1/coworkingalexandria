import type { Lang } from '../site.config';

export const ui = {
  en: {
    siteName: 'Coworking Alexandria',
    tagline: 'Where to work in Alexandria, Egypt',
    nav: { home: 'Home', guides: 'Guides', areas: 'Neighborhoods', glossary: 'Glossary', places: 'Coworking spaces', suggest: 'Suggest a place', about: 'About' },
    switchLang: 'العربية',
    readGuide: 'Read guide',
    allGuides: 'All guides',
    updated: 'Last checked',
    minRead: 'min read',
    sources: 'Sources',
    sourcesNote: 'We check facts against the sources below. Prices, rules and opening hours change — confirm before you go.',
    onThisPage: 'On this page',
    footerAbout: 'An independent guide to coworking spaces, work-friendly cafés and places to study in Alexandria.',
    editorial: 'How we check facts',
    rights: 'All rights reserved.',
    breadcrumbHome: 'Home',
    breadcrumbGuides: 'Guides',
    related: 'Keep reading',
  },
  ar: {
    siteName: 'كووركينج إسكندرية',
    tagline: 'تشتغل فين في إسكندرية؟',
    nav: { home: 'الرئيسية', guides: 'الأدلة', areas: 'المناطق', glossary: 'القاموس', places: 'أماكن الكووركينج', suggest: 'رشّح مكان', about: 'عن الموقع' },
    switchLang: 'English',
    readGuide: 'اقرأ الدليل',
    allGuides: 'كل الأدلة',
    updated: 'آخر مراجعة',
    minRead: 'دقايق قراءة',
    sources: 'المصادر',
    sourcesNote: 'بنراجع المعلومات على المصادر اللي تحت. الأسعار والقوانين والمواعيد بتتغير — اتأكد قبل ما تروح.',
    onThisPage: 'في الصفحة دي',
    footerAbout: 'دليل مستقل لأماكن الكووركينج والكافيهات المناسبة للشغل وأماكن المذاكرة في إسكندرية.',
    editorial: 'إزاي بنراجع المعلومات',
    rights: 'جميع الحقوق محفوظة.',
    breadcrumbHome: 'الرئيسية',
    breadcrumbGuides: 'الأدلة',
    related: 'كمّل قراءة',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'ar' : 'en');
