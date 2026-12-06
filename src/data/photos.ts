// Photo registry. Only images with a free license (public domain, CC0, CC BY, CC BY-SA) from Wikimedia Commons.
// Every photo shows its credit wherever it is displayed (see components/Photo.astro).
import type { ImageMetadata } from 'astro';
import corniche from '../assets/photos/corniche.jpg';
import saadZaghloul from '../assets/photos/saad-zaghloul-square.jpg';
import bibliotheca from '../assets/photos/bibliotheca-alexandrina.jpg';
import sportingClub from '../assets/photos/sporting-club.jpg';
import sidiGaber from '../assets/photos/sidi-gaber-station.jpg';
import smouha from '../assets/photos/smouha.jpg';
import kafrAbdo from '../assets/photos/kafr-abdo.jpg';
import stanley from '../assets/photos/stanley-bridge.jpg';
import sanStefano from '../assets/photos/san-stefano.jpg';
import miami from '../assets/photos/miami-beach.jpg';
import montaza from '../assets/photos/montaza-lighthouse.jpg';
import tram from '../assets/photos/yellow-tram.jpg';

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
  sidiGaber: {
    file: sidiGaber,
    alt: { en: 'The modern concourse of Sidi Gaber railway station in Alexandria', ar: 'صالة محطة قطر سيدي جابر في إسكندرية' },
    author: 'Mohammed Mahdy', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:%D9%85%D8%AD%D8%B7%D8%A9_%D9%82%D8%B7%D8%A7%D8%B1_%D8%B3%D9%8A%D8%AF%D9%8A_%D8%AC%D8%A7%D8%A8%D8%B1_%D8%A7%D9%84%D8%A7%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9.jpg',
  },
  smouha: {
    file: smouha,
    alt: { en: 'Modern residential and office buildings along a palm-lined street in Smouha', ar: 'عماير سكنية ومكاتب حديثة على شارع فيه نخل في سموحة' },
    author: 'Abdelrhman 1990', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Smouha.jpg',
  },
  kafrAbdo: {
    file: kafrAbdo,
    alt: { en: 'A quiet tree-lined residential street in Kafr Abdo', ar: 'شارع سكني هادي فيه شجر في كفر عبده' },
    author: 'Wing045', license: 'Public domain', licenseUrl: '',
    source: 'https://commons.wikimedia.org/wiki/File:Kafr_Abdou,_Alexandria,_Egypt.jpg',
  },
  stanley: {
    file: stanley,
    alt: { en: 'Stanley Bridge and its towers over the bay in Alexandria', ar: 'كوبري ستانلي وأبراجه على الخليج في إسكندرية' },
    author: 'Шухрат Саъдиев', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Stanley_Bridge,_Alexandria,_Jan._2019-1.jpg',
  },
  sanStefano: {
    file: sanStefano,
    alt: { en: 'The San Stefano Grand Plaza towers on the Alexandria seafront', ar: 'أبراج سان ستيفانو جراند بلازا على بحر إسكندرية' },
    author: 'Sowr', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:San_Stefano_Grand_Plaza,_Alexandria,_Egypt.jpg',
  },
  miami: {
    file: miami,
    alt: { en: 'The seafront promenade at Miami beach in eastern Alexandria', ar: 'ممشى البحر عند شاطئ ميامي في شرق إسكندرية' },
    author: 'Ibrahim-saeed', license: 'Public domain', licenseUrl: '',
    source: 'https://commons.wikimedia.org/wiki/File:Miami_Alexandria_beach.jpg',
  },
  montaza: {
    file: montaza,
    alt: { en: 'The lighthouse and bridge beside the Montaza gardens', ar: 'الفنار والكوبري جنب حدايق المنتزه' },
    author: 'علاء', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Lighthouse_beside_the_Montaza_garden_in_Alexandria.jpg',
  },
  tram: {
    file: tram,
    alt: { en: 'A yellow Alexandria tram at a stop in Mansheya', ar: 'ترام إسكندرية الأصفر في محطة في المنشية' },
    author: 'Faris El-Gwely', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Manshiya_Tramway_(Yellow_Tram).JPG',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

// Which photo leads each neighborhood page and guide (by guide `key`).
export const AREA_PHOTOS: Partial<Record<string, PhotoKey>> = {
  'montaza-mandara': 'montaza',
  'louran-miami': 'miami',
  'san-stefano': 'sanStefano',
  'stanley': 'stanley',
  'kafr-abdo': 'kafrAbdo',
  'smouha': 'smouha',
  'sidi-gaber': 'sidiGaber',
  'raml-station': 'saadZaghloul',
  'shatby-camp-caesar': 'bibliotheca',
  'sporting-ibrahimiya': 'sportingClub',
};
export const GUIDE_PHOTOS: Partial<Record<string, PhotoKey>> = {
  'weather': 'montaza',
  'nomad': 'stanley',
  'vs-cairo': 'sidiGaber',
  transport: 'tram',
  neighborhoods: 'corniche',
  study: 'bibliotheca',
};
