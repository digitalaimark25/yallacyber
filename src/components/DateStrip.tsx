import type { Language } from '../types';
import type { DateOption } from '../utils/dates';

interface DateStripProps {
  lang: Language;
  days: DateOption[];
  selectedDateIso: string;
  onSelectDate: (iso: string) => void;
  edgeFlush?: boolean;
}

export function DateStrip({
  lang,
  days,
  selectedDateIso,
  onSelectDate,
  edgeFlush = false,
}: DateStripProps) {
  return (
    <div
      role="listbox"
      aria-label={lang === 'ar' ? 'اختار اليوم' : 'Select Date'}
      className={`flex items-center gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain touch-pan-x no-scrollbar py-0.5 ${
        edgeFlush
          ? '-mx-3.5 sm:-mx-6 px-3.5 sm:px-6 scroll-px-3.5 sm:scroll-px-6'
          : 'w-full'
      }`}
    >
      {days.map((day) => {
        const active = day.iso === selectedDateIso;
        return (
          <button
            key={day.iso}
            id={`date-pill-${day.iso}`}
            type="button"
            role="option"
            aria-selected={active}
            onClick={() => onSelectDate(day.iso)}
            className={`shrink-0 flex flex-col items-center justify-center rounded-2xl px-3.5 py-2 min-w-[64px] transition-all cursor-pointer tabular-nums ${
              active
                ? 'bg-[#00E5FF] text-[#0B0F1E] shadow-[0_0_16px_rgba(0,229,255,0.42)]'
                : 'border border-white/10 bg-[#131A33] text-slate-300 hover:border-[#00E5FF]/40 hover:text-white'
            }`}
          >
            <span
              className={`text-[10px] font-extrabold uppercase tracking-wider ${
                active ? 'text-[#0B0F1E]/80' : 'text-slate-400'
              }`}
            >
              {lang === 'ar' ? day.dayShortAr : day.dayShortEn}
            </span>
            <span className="text-sm font-black leading-tight mt-0.5">
              {day.dayNum}
            </span>
          </button>
        );
      })}
    </div>
  );
}
