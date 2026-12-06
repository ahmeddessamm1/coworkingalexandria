// Central site settings. Fill GA_ID once Google Analytics is set up (e.g. 'G-XXXXXXX').
export const SITE = {
  domain: 'coworkingalexandria.com',
  url: 'https://coworkingalexandria.com',
  GA_ID: '',
  // Form endpoint for moderated suggestions/reviews (e.g. a Web3Forms access key). Empty = form shows email fallback.
  FORM_ACCESS_KEY: '',
  CONTACT_EMAIL: 'hello@coworkingalexandria.com',
};

export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];
