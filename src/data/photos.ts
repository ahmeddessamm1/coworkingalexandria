// Photo registry. Only images with a free license (public domain, CC0, CC BY, CC BY-SA) from Wikimedia Commons.
// Every photo shows its credit wherever it is displayed (see components/Photo.astro).
import type { ImageMetadata } from 'astro';
import corniche from '../assets/photos/corniche.jpg';
import saadZaghloul from '../assets/photos/saad-zaghloul-square.jpg';
import bibliotheca from '../assets/photos/bibliotheca-alexandrina.jpg';
import sportingClub from '../assets/photos/sporting-club.jpg';

export interface Photo {
  file: ImageMetadata;
  alt: { en: string; ar: string };
  author: string;
  license: string;
  licenseUrl: string;
  source: string; // Commons file page
}

export const PHOTOS = {
  corniche: {
    file: corniche,
    alt: { en: 'The Alexandria Corniche curving along the Mediterranean on a sunny day', ar: 'كورنيش إسكندرية على البحر المتوسط في يوم مشمس' },
    author: 'Abdelrhman 1990', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Corniche_of_Alexandria.jpg',
  },
  saadZaghloul: {
    file: saadZaghloul,
    alt: { en: 'Saad Zaghloul Square near Raml Station, with palm trees and the sea behind', ar: 'ميدان سعد زغلول جنب محطة الرمل، بالنخل والبحر وراه' },
    author: 'Marsupium', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Saad_Zaghloul_square_04.jpg',
  },
  bibliotheca: {
    file: bibliotheca,
    alt: { en: 'The Bibliotheca Alexandrina and its tilted disc roof on the Shatby seafront', ar: 'مكتبة الإسكندرية بسقفها المائل على بحر الشاطبي' },
    author: 'Hassan Hamdy wahidy', license: 'Public domain', licenseUrl: '',
    source: 'https://commons.wikimedia.org/wiki/File:Bibliotheca_Alexandrina_GLAM_EGY_05.jpg',
  },
  sportingClub: {
    file: sportingClub,
    alt: { en: 'The entrance gate of the Alexandria Sporting Club', ar: 'بوابة نادي سبورتنج في إسكندرية' },
    author: 'Abdelrhman 1990', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Alexandria_Sporting_Club.jpg',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

// Which photo leads each neighborhood page and guide (by guide `key`).
export const AREA_PHOTOS: Partial<Record<string, PhotoKey>> = {
  'raml-station': 'saadZaghloul',
  'shatby-camp-caesar': 'bibliotheca',
  'sporting-ibrahimiya': 'sportingClub',
};
export const GUIDE_PHOTOS: Partial<Record<string, PhotoKey>> = {
  neighborhoods: 'corniche',
  study: 'bibliotheca',
};
