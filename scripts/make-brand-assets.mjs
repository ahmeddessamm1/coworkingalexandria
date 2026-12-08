// Generates the share image, app icons and manifest from the brand marks.
// Needs Readex Pro installed as a system font for the share image text (see README). Run: node scripts/make-brand-assets.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const C = { sea: '#0b5a8e', deep: '#073f63', sun: '#ffc83a', ink: '#0c1b29', mist: '#c9def0' };
const B = { name: 'Coworking Alexandria', nameAr: 'كووركينج إسكندرية', short: 'Cowork Alex',
  line: ['Coworking spaces and work cafés,', 'checked and mapped by neighborhood'] };

// Pin mark. tone 'brand' = blue pin on light; 'light' = white pin on blue.
const pin = (tone, id = 'p') => {
  const body = tone === 'light' ? '#ffffff' : C.sea;
  const wave = tone === 'light' ? C.sea : '#ffffff';
  return `<defs><clipPath id="${id}"><circle cx="32" cy="25" r="22"/></clipPath></defs>
  <path d="M32 61 14.58 38.44A22 22 0 1 1 49.42 38.44Z" fill="${body}"/>
  <g clip-path="url(#${id})"><path d="M21 29a11 11 0 0 1 22 0Z" fill="${C.sun}"/>
  <path d="M8 34.5c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3 4 3 8 3" fill="none" stroke="${wave}" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M8 41.5c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3 4 3 8 3" fill="none" stroke="${wave}" stroke-width="3.4" stroke-linecap="round" opacity=".6"/></g>`;
};

// App icons: a full-bleed sea tile with the white pin, safe for maskable cropping.
const tile = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${C.sea}"/><g transform="translate(14 13) scale(.5625)">${pin('light', 't')}</g></svg>`;
for (const [size, file] of [[180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) {
  await sharp(Buffer.from(tile(size))).png().toFile(`public/${file}`);
}
const fav = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 64 64">${pin('brand', 'f')}</svg>`;
await sharp(Buffer.from(fav), { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');
writeFileSync('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  ${pin('brand', 'cw-head')}\n</svg>\n`);

// Share image: the home hero in miniature: sea, the yellow Corniche line with its stops, the sun on the line.
const stops = ['Raml Station', 'Shatby', 'Sporting', 'Sidi Gaber', 'Roushdy', 'Stanley', 'Gleem', 'San Stefano', 'Miami', 'Montaza'];
const labelled = new Set(['Raml Station', 'Sidi Gaber', 'San Stefano', 'Montaza']);
const lineY = 432, x0 = 140, x1 = 1060;
const xs = stops.map((_, i) => x0 + (i * (x1 - x0)) / (stops.length - 1));
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect width="1200" height="${lineY}" fill="${C.sea}"/>
  <path d="M780 ${lineY}a85 85 0 0 1 170 0Z" fill="${C.sun}"/>
  <rect y="${lineY - 6}" width="1200" height="12" fill="${C.sun}"/>
  ${xs.map((x, i) => `<circle cx="${x}" cy="${lineY}" r="17" fill="#fff" stroke="${C.ink}" stroke-width="7"/>`).join('')}
  ${xs.map((x, i) => (labelled.has(stops[i]) ? `<text x="${x}" y="${lineY + 58}" text-anchor="middle" font-family="Readex Pro" font-weight="600" font-size="26" fill="${C.ink}">${stops[i]}</text>` : '')).join('')}
  <g transform="translate(84 70) scale(1.6)">${pin('light', 'o')}</g>
  <text x="200" y="138" font-family="Readex Pro" font-weight="bold" font-size="64" fill="#fff">${B.name}</text>
  <text x="200" y="208" font-family="Readex Pro" font-weight="bold" font-size="46" fill="${C.mist}">${B.nameAr}</text>
  <text x="90" y="300" font-family="Readex Pro" font-size="34" fill="#fff">${B.line[0]}</text>
  <text x="90" y="346" font-family="Readex Pro" font-size="34" fill="#fff">${B.line[1]}</text>
  <text x="90" y="590" font-family="Readex Pro" font-size="26" fill="#4a5d6e">coworkingalexandria.com</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-default.png');

writeFileSync('public/manifest.webmanifest', JSON.stringify({
  name: B.name, short_name: B.short, start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: C.sea,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
}, null, 2) + '\n');
console.log('brand assets written');
