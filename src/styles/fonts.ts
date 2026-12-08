// Self-hosted Readex Pro (one variable file per script, weights 160–700), preloaded, with font-display: optional.
// 'optional' + preload avoids the layout shift a late-swapping web font causes (Lighthouse CLS).
import arabic from '@fontsource-variable/readex-pro/files/readex-pro-arabic-wght-normal.woff2?url';
import latin from '@fontsource-variable/readex-pro/files/readex-pro-latin-wght-normal.woff2?url';

const AR = 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC';
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const face = (src: string, range: string) =>
  `@font-face{font-family:'Readex Pro';font-style:normal;font-weight:160 700;font-display:optional;src:url(${src}) format('woff2');unicode-range:${range};}`;

export const FONT_CSS = face(arabic, AR) + face(latin, LATIN);
export const preloadFonts = (lang: 'en' | 'ar') => (lang === 'ar' ? [arabic, latin] : [latin]);
