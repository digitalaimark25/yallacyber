import type { District } from '../types';

export const CAIRO_DISTRICTS: District[] = [
  {
    id: 'all',
    en: 'All Cairo',
    ar: 'كل القاهرة',
    subAreas: [],
  },
  {
    id: 'heliopolis',
    en: 'Heliopolis',
    ar: 'مصر الجديدة',
    subAreas: [
      { id: 'all', en: 'All', ar: 'الكل' },
      { id: 'korba', en: 'El Korba', ar: 'الكوربة' },
      { id: 'roxy', en: 'Roxy', ar: 'روكسي' },
      { id: 'hegaz', en: 'El Hegaz', ar: 'الحجاز' },
      { id: 'triumph', en: 'Triumph', ar: 'تريومف' },
      { id: 'sheraton', en: 'Sheraton', ar: 'شيراتون' },
      { id: 'merghany', en: 'El Merghany', ar: 'الميرغني' },
    ],
  },
  {
    id: 'nasr_city',
    en: 'Nasr City',
    ar: 'مدينة نصر',
    subAreas: [
      { id: 'all', en: 'All', ar: 'الكل' },
      { id: 'abbas', en: 'Abbas El Akkad', ar: 'عباس العقاد' },
      { id: 'makram', en: 'Makram Ebeid', ar: 'مكرم عبيد' },
      { id: '7th_district', en: '7th District', ar: 'الحي السابع' },
      { id: 'mostafa_nahas', en: 'Mostafa El Nahas', ar: 'مصطفى النحاس' },
    ],
  },
  {
    id: 'maadi',
    en: 'Maadi',
    ar: 'المعادي',
    subAreas: [
      { id: 'all', en: 'All', ar: 'الكل' },
      { id: 'degla', en: 'Degla', ar: 'دجلة' },
      { id: 'road9', en: 'Road 9', ar: 'شارع 9' },
      { id: 'new_maadi', en: 'New Maadi', ar: 'المعادي الجديدة' },
      { id: 'zahraa', en: 'Zahraa El Maadi', ar: 'زهراء المعادي' },
    ],
  },
  {
    id: 'dokki_mohandessin',
    en: 'Dokki & Mohandessin',
    ar: 'الدقي والمهندسين',
    subAreas: [
      { id: 'all', en: 'All', ar: 'الكل' },
      { id: 'gamaet_dowal', en: 'Gamaet El Dowal', ar: 'جامعة الدول' },
      { id: 'lebanon', en: 'Lebanon Sq', ar: 'ميدان لبنان' },
      { id: 'dokki', en: 'Dokki', ar: 'الدقي' },
      { id: 'shehab', en: 'Shehab St', ar: 'شارع شهاب' },
    ],
  },
  {
    id: 'zayed_october',
    en: 'Sheikh Zayed & October',
    ar: 'زايد وأكتوبر',
    subAreas: [
      { id: 'all', en: 'All', ar: 'الكل' },
      { id: 'arkan', en: 'Arkan', ar: 'أركان' },
      { id: 'zayed_central', en: 'Sheikh Zayed', ar: 'الشيخ زايد' },
      { id: 'hosary', en: 'El Hosary', ar: 'الحصري' },
      { id: 'motamayez', en: 'Motamayez', ar: 'الحي المتميز' },
    ],
  },
];

export const DISTRICT_MAP = Object.fromEntries(
  CAIRO_DISTRICTS.map((d) => [d.id, d])
) as Record<District['id'], District>;
