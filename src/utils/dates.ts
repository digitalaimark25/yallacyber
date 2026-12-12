export interface DateOption {
  iso: string; // YYYY-MM-DD
  dayShortEn: string; // SAT
  dayShortAr: string; // السبت
  dayNum: number; // 12
  fullLabelEn: string; // Sat, Dec 12
  fullLabelAr: string; // السبت 12 ديسمبر
}

const DAYS_EN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const DAYS_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const MONTHS_AR = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

export function getNext7Days(): DateOption[] {
  const result: DateOption[] = [];
  const base = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dayIdx = d.getDay();
    const dayNum = d.getDate();
    const monthIdx = d.getMonth();

    const dayShortEn = DAYS_EN[dayIdx];
    const dayShortAr = DAYS_AR[dayIdx];

    result.push({
      iso: `${yyyy}-${mm}-${dd}`,
      dayShortEn,
      dayShortAr,
      dayNum,
      fullLabelEn:
        i === 0
          ? `Today • ${dayShortEn} ${dayNum} ${MONTHS_EN[monthIdx]}`
          : `${dayShortEn}, ${MONTHS_EN[monthIdx]} ${dayNum}`,
      fullLabelAr:
        i === 0
          ? `النهاردة • ${dayShortAr} ${dayNum} ${MONTHS_AR[monthIdx]}`
          : `${dayShortAr} ${dayNum} ${MONTHS_AR[monthIdx]}`,
    });
  }
  return result;
}

export const QUICK_TIME_SLOTS = [
  { ar: '5:30 م', en: '5:30 PM' },
  { ar: '6:00 م', en: '6:00 PM' },
  { ar: '7:00 م', en: '7:00 PM' },
  { ar: '8:00 م', en: '8:00 PM' },
  { ar: '9:00 م', en: '9:00 PM' },
  { ar: '10:30 م', en: '10:30 PM' },
] as const;
