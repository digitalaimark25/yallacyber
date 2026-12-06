import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  Gamepad2,
  MapPin,
  Monitor,
  Navigation,
  Sparkles,
  Star,
} from 'lucide-react';
import { DISTRICT_MAP } from '../data/locations';
import { getCopy } from '../data/translations';
import type { Language, Venue } from '../types';

interface VenueCardProps {
  venue: Venue;
  lang: Language;
  isPitchCustomized?: boolean;
  onSelect: (venue: Venue) => void;
}

export function VenueCard({
  venue,
  lang,
  isPitchCustomized = false,
  onSelect,
}: VenueCardProps) {
  const t = getCopy(lang);
  const district = DISTRICT_MAP[venue.districtId];
  const isAvailable = venue.availableNow > 0;
  const ArrowIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      onClick={() => onSelect(venue)}
      id={`venue-card-${venue.id}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-[#131A33] transition-all cursor-pointer ${
        venue.isFeatured
          ? 'border-[#00E5FF]/40 shadow-[0_8px_32px_-8px_rgba(0,229,255,0.22)] hover:border-[#00E5FF]/75'
          : 'border-white/10 hover:border-[#00E5FF]/45 hover:shadow-[0_12px_32px_-12px_rgba(0,229,255,0.2)]'
      }`}
    >
      {/* Top Visual Banner with Venue Atmosphere */}
      <div
        className={`relative h-28 bg-gradient-to-br ${venue.accentGradient} p-4 flex flex-col justify-between border-b border-white/8`}
      >
        <div className="flex items-start justify-between gap-2">
          {/* District & Micro-Neighborhood Badge */}
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/75 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-100">
            <MapPin className="h-3 w-3 text-[#00E5FF]" />
            <span>
              {lang === 'ar'
                ? `${venue.subAreaAr}، ${district.ar}`
                : `${venue.subAreaEn}, ${district.en}`}
            </span>
          </span>

          {/* Rating & Distance */}
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/75 backdrop-blur-md border border-white/10 px-2 py-1 text-[11px] font-bold text-amber-300 tabular-nums">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {venue.rating.toFixed(1)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/75 backdrop-blur-md border border-white/10 px-2 py-1 text-[11px] font-semibold text-slate-300 tabular-nums">
              <Navigation className="h-2.5 w-2.5 text-[#00E5FF]" />
              {venue.distanceKm} {t.km}
            </span>
          </div>
        </div>

        {/* Bottom row of banner: Featured / Live Availability */}
        <div className="flex items-center justify-between gap-2">
          {/* Live Availability Badge */}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-extrabold ${
              isAvailable
                ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/40'
                : 'bg-rose-500/20 text-rose-300 border border-rose-500/35'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isAvailable ? 'bg-[#00E5FF] animate-pulse' : 'bg-rose-400'
              }`}
            />
            {t.devicesAvailableNow(venue.availableNow)}
          </span>

          {venue.isFeatured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#A855F7]/25 border border-[#A855F7]/50 px-2.5 py-0.5 text-[11px] font-extrabold text-purple-200">
              <Sparkles className="h-3 w-3 text-[#A855F7]" />
              {isPitchCustomized ? t.pitchLiveBadge : t.featuredBadge}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 space-y-3.5">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#00E5FF] transition-colors leading-snug">
            {lang === 'ar' ? venue.nameAr : venue.nameEn}
          </h3>
          <p className="mt-0.5 text-xs text-slate-400 flex items-center gap-1.5">
            <Monitor className="h-3.5 w-3.5 text-slate-500 shrink-0" />
            <span>{venue.screenHighlight}</span>
          </p>
        </div>

        {/* Console & Feature Tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          {venue.consoles.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B0F1E]/80 px-2 py-1 text-[11px] font-bold text-slate-200"
            >
              <Gamepad2 className="h-3 w-3 text-[#00E5FF]" />
              {c}
            </span>
          ))}
          {venue.hasVipRooms && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#A855F7]/35 bg-[#A855F7]/15 px-2 py-1 text-[11px] font-bold text-purple-200">
              <Crown className="h-3 w-3 text-[#A855F7]" />
              {t.vipRooms}
            </span>
          )}
          {venue.has120Hz && (
            <span className="rounded-lg border border-[#00E5FF]/25 bg-[#00E5FF]/10 px-2 py-1 text-[11px] font-bold text-[#00E5FF]">
              120Hz
            </span>
          )}
        </div>

        {/* Footer: Starting Price + Reserve CTA */}
        <div className="flex items-center justify-between border-t border-white/8 pt-3">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {t.startingFrom}
            </span>
            <div className="flex items-baseline gap-1 tabular-nums">
              <span className="text-lg font-black text-white">{venue.startingPriceEgp}</span>
              <span className="text-xs font-bold text-[#00E5FF]">{t.egpPerHr}</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] px-3.5 py-2 text-xs font-black text-[#0B0F1E] shadow-[0_0_16px_rgba(0,229,255,0.28)] group-hover:shadow-[0_0_22px_rgba(0,229,255,0.5)] transition-all">
            <span>{t.bookNow}</span>
            <ArrowIcon className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
