import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Gamepad2, MapPin, MonitorPlay, Search, X, Zap } from 'lucide-react';
import { CAIRO_DISTRICTS, DISTRICT_MAP } from '../data/locations';
import { FEATURE_CHIPS, getCopy } from '../data/translations';
import type { DistrictId, FeatureFilterId, Language } from '../types';

interface LocationFilterProps {
  lang: Language;
  selectedDistrict: DistrictId;
  selectedSubArea: string;
  activeFeatures: FeatureFilterId[];
  searchQuery: string;
  onSelectDistrict: (districtId: DistrictId) => void;
  onSelectSubArea: (subAreaId: string) => void;
  onToggleFeature: (featureId: FeatureFilterId) => void;
  onSearchChange: (q: string) => void;
}

const FEATURE_ICONS: Record<FeatureFilterId, typeof Gamepad2> = {
  ps5: Gamepad2,
  vip: Crown,
  available: Zap,
  hz120: MonitorPlay,
};

export function LocationFilter({
  lang,
  selectedDistrict,
  selectedSubArea,
  activeFeatures,
  searchQuery,
  onSelectDistrict,
  onSelectSubArea,
  onToggleFeature,
  onSearchChange,
}: LocationFilterProps) {
  const t = getCopy(lang);
  const currentDistrict = DISTRICT_MAP[selectedDistrict];
  const subAreas = currentDistrict?.subAreas ?? [];

  return (
    <section aria-label="Location and feature filters" className="w-full max-w-full min-w-0 space-y-3">
      {/* Search Bar */}
      <div className="relative w-full">
        <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-slate-400" />
        <input
          id="input-venue-search"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full rounded-2xl border border-white/10 bg-[#131A33] py-3 ps-10 pe-10 text-sm text-white placeholder:text-slate-400 focus:border-[#00E5FF]/60 focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20 transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute top-1/2 -translate-y-1/2 end-3 rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Level 1: Main Cairo Districts */}
      <div className="flex w-full max-w-full min-w-0 items-center gap-2 overflow-x-auto no-scrollbar touch-pan-x pb-0.5">
        {CAIRO_DISTRICTS.map((district) => {
          const active = selectedDistrict === district.id;
          return (
            <button
              key={district.id}
              id={`district-${district.id}`}
              type="button"
              onClick={() => onSelectDistrict(district.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-[#00E5FF] text-[#0B0F1E] shadow-[0_0_16px_rgba(0,229,255,0.4)]'
                  : 'border border-white/10 bg-[#131A33] text-slate-200 hover:border-[#00E5FF]/40 hover:text-white'
              }`}
            >
              <MapPin className={`h-3.5 w-3.5 ${active ? 'text-[#0B0F1E]' : 'text-[#00E5FF]'}`} />
              <span>{lang === 'ar' ? district.ar : district.en}</span>
            </button>
          );
        })}
      </div>

      {/* Level 2: Dynamic Micro-Neighborhood Sub-Filters */}
      <AnimatePresence initial={false}>
        {subAreas.length > 0 && (
          <motion.div
            key={selectedDistrict}
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -4 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-full overflow-hidden"
          >
            <div className="flex w-full max-w-full min-w-0 items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x rounded-2xl border border-[#00E5FF]/15 bg-[#131A33]/70 p-2">
              {subAreas.map((sub) => {
                const active = selectedSubArea === sub.id;
                return (
                  <button
                    key={sub.id}
                    id={`subarea-${sub.id}`}
                    type="button"
                    onClick={() => onSelectSubArea(sub.id)}
                    className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#A855F7] text-white shadow-[0_0_14px_rgba(168,85,247,0.45)]'
                        : 'bg-[#0B0F1E]/60 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {lang === 'ar' ? sub.ar : sub.en}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Feature Filter Chips */}
      <div className="flex w-full max-w-full min-w-0 items-center gap-2 overflow-x-auto no-scrollbar touch-pan-x pt-0.5">
        {FEATURE_CHIPS.map((chip) => {
          const active = activeFeatures.includes(chip.id);
          const Icon = FEATURE_ICONS[chip.id];
          const isVip = chip.id === 'vip';
          return (
            <button
              key={chip.id}
              id={`feature-${chip.id}`}
              type="button"
              onClick={() => onToggleFeature(chip.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                active
                  ? isVip
                    ? 'border-[#A855F7] bg-[#A855F7]/20 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.35)]'
                    : 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.28)]'
                  : 'border-white/10 bg-[#131A33]/80 text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? chip.ar : chip.en}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
