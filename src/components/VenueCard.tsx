import { motion } from 'framer-motion';
import { Clock, MapPin, Star } from 'lucide-react';
import { DISTRICT_MAP } from '../data/locations';
import { getCopy } from '../data/translations';
import type { Language, Venue } from '../types';
import { QUICK_TIME_SLOTS } from '../utils/dates';

interface VenueCardProps {
  venue: Venue;
  lang: Language;
  onSelect: (venue: Venue) => void;
  onSelectTimeSlot?: (venue: Venue, slotIdx: number) => void;
}

export function VenueCard({
  venue,
  lang,
  onSelect,
  onSelectTimeSlot,
}: VenueCardProps) {
  const t = getCopy(lang);
  const district = DISTRICT_MAP[venue.districtId];
  const isAvailable = venue.availableNow > 0;

  const specsParts: string[] = [
    t.privateRoomBadge,
    venue.consoles.join(' / '),
    ...(venue.has120Hz ? ['120Hz'] : []),
  ];

  const previewSlots = QUICK_TIME_SLOTS.slice(0, 4);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={() => onSelect(venue)}
      id={`venue-card-${venue.id}`}
      className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#131A33] p-4 sm:p-5 transition-all hover:border-[#00E5FF]/50 hover:shadow-[0_12px_32px_-12px_rgba(0,229,255,0.22)] cursor-pointer space-y-3"
    >
      {/* Top Row: Venue Name + Rating & Distance */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#00E5FF] transition-colors leading-snug">
          {lang === 'ar' ? venue.nameAr : venue.nameEn}
        </h3>

        <div className="flex shrink-0 items-center gap-2 text-xs text-slate-400 tabular-nums pt-0.5">
          <span className="inline-flex items-center gap-1 font-bold text-amber-300">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {venue.rating.toFixed(1)}
          </span>
          <span className="text-slate-600">•</span>
          <span>
            {venue.distanceKm} {t.km}
          </span>
        </div>
      </div>

      {/* Middle Row: Location + Availability Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300">
          <MapPin className="h-3.5 w-3.5 text-[#00E5FF] shrink-0" />
          <span>
            {lang === 'ar'
              ? `${district.ar} • ${venue.subAreaAr}`
              : `${district.en} • ${venue.subAreaEn}`}
          </span>
        </span>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
            isAvailable
              ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/40 shadow-[0_0_12px_rgba(0,229,255,0.22)]'
              : 'bg-rose-500/15 text-rose-300 border border-rose-500/35'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isAvailable ? 'bg-[#00E5FF] animate-pulse' : 'bg-rose-400'
            }`}
          />
          {t.devicesAvailableNow(venue.availableNow)}
        </span>
      </div>

      {/* BiDi-isolated Specs Line */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-400">
        {specsParts.map((part, idx) => (
          <span key={part} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <span aria-hidden="true" className="text-slate-600">
                •
              </span>
            )}
            <bdi>{part}</bdi>
          </span>
        ))}
      </div>

      {/* Quick-Tap Time Slot Pills for Selected Date */}
      {onSelectTimeSlot && (
        <div className="flex items-center gap-1.5 overflow-x-auto overflow-y-hidden overscroll-x-contain no-scrollbar touch-pan-x pt-0.5">
          <Clock className="h-3.5 w-3.5 text-[#00E5FF] shrink-0" />
          {previewSlots.map((slot, idx) => (
            <button
              key={slot.en}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTimeSlot(venue, idx);
              }}
              className="shrink-0 rounded-xl border border-[#00E5FF]/30 bg-[#0B0F1E]/85 px-2.5 py-1 text-[11px] font-extrabold text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#0B0F1E] transition-all cursor-pointer tabular-nums"
            >
              {lang === 'ar' ? slot.ar : slot.en}
            </button>
          ))}
        </div>
      )}

      {/* Bottom Row: Starting price + Crisp Book CTA */}
      <div className="flex items-center justify-between border-t border-white/8 pt-3">
        <div className="flex items-baseline gap-1.5 tabular-nums">
          <span className="text-[11px] font-semibold text-slate-400">
            {t.startingFrom}
          </span>
          <span className="text-lg font-black text-white">{venue.startingPriceEgp}</span>
          <span className="text-xs font-bold text-[#00E5FF]">{t.egpPerHr}</span>
        </div>

        <span className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] px-5 py-2 text-xs sm:text-sm font-black text-[#0B0F1E] shadow-[0_0_16px_rgba(0,229,255,0.28)] group-hover:shadow-[0_0_22px_rgba(0,229,255,0.5)] transition-all">
          {t.bookNow}
        </span>
      </div>
    </motion.article>
  );
}
