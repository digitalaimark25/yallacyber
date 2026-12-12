import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  Sparkles,
  Star,
  Ticket,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { CAIRO_DISTRICTS, DISTRICT_MAP } from '../data/locations';
import { getCopy } from '../data/translations';
import type {
  DistrictId,
  FeatureFilterId,
  GamerProfile,
  Language,
  Venue,
} from '../types';
import type { DateOption } from '../utils/dates';
import { DateStrip } from './DateStrip';
import { LocationFilter } from './LocationFilter';
import { VenueCard } from './VenueCard';
import { VenueImage } from './VenueImage';

interface ExploreHomeProps {
  lang: Language;
  gamer: GamerProfile;
  venues: Venue[];
  filteredVenues: Venue[];
  days: DateOption[];
  selectedDateIso: string;
  onSelectDate: (iso: string) => void;
  selectedDistrict: DistrictId;
  selectedSubArea: string;
  activeFeatures: FeatureFilterId[];
  searchQuery: string;
  onSelectDistrict: (id: DistrictId) => void;
  onSelectSubArea: (id: string) => void;
  onToggleFeature: (id: FeatureFilterId) => void;
  onSearchChange: (q: string) => void;
  onResetFilters: () => void;
  onSelectVenue: (venue: Venue, preselectedSlotIdx?: number) => void;
  onGoToBookings: () => void;
  onLocationModalChange?: (isOpen: boolean) => void;
}

export function ExploreHome({
  lang,
  gamer,
  venues,
  filteredVenues,
  days,
  selectedDateIso,
  onSelectDate,
  selectedDistrict,
  selectedSubArea,
  activeFeatures,
  searchQuery,
  onSelectDistrict,
  onSelectSubArea,
  onToggleFeature,
  onSearchChange,
  onResetFilters,
  onSelectVenue,
  onGoToBookings,
  onLocationModalChange,
}: ExploreHomeProps) {
  const t = getCopy(lang);
  const [showAllList, setShowAllList] = useState(false);
  const [isLocationPickerOpen, setIsLocationPickerOpen] = useState(false);

  const openLocationPicker = () => {
    setIsLocationPickerOpen(true);
    onLocationModalChange?.(true);
  };

  const closeLocationPicker = () => {
    setIsLocationPickerOpen(false);
    onLocationModalChange?.(false);
  };

  const ArrowIcon = lang === 'ar' ? ChevronLeft : ChevronRight;
  const firstName =
    lang === 'ar' ? gamer.nameAr.split(' ')[0] : gamer.nameEn.split(' ')[0];

  const currentDistrict = DISTRICT_MAP[selectedDistrict];
  const currentSubArea = currentDistrict?.subAreas.find(
    (s) => s.id === selectedSubArea
  );

  const locationLabel =
    selectedDistrict === 'all'
      ? lang === 'ar'
        ? 'كل القاهرة'
        : 'All Cairo'
      : selectedSubArea !== 'all' && currentSubArea
        ? lang === 'ar'
          ? `${currentSubArea.ar} • ${currentDistrict.ar}`
          : `${currentSubArea.en} • ${currentDistrict.en}`
        : lang === 'ar'
          ? `${currentDistrict.ar} • القاهرة`
          : `${currentDistrict.en} • Cairo`;

  const featuredVenue = filteredVenues[0] ?? venues[0];
  const carouselVenues = filteredVenues.length > 0 ? filteredVenues : venues;
  const nearestAvailableVenue =
    venues.find((v) => v.availableNow > 0) ?? venues[0];

  const isSearching = searchQuery.trim().length > 0 || showAllList;

  return (
    <div className="space-y-3">
      {/* Greeting & Location Row (Dedicated Full-Width Row Below Top Bar) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-lg sm:text-xl font-black text-white">
          {t.greeting(firstName)}
        </h1>

        <div className="flex items-center gap-2">
          <button
            id="btn-open-location-picker"
            type="button"
            onClick={openLocationPicker}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/35 bg-[#131A33] px-3 py-1.5 text-xs font-extrabold text-white shadow-[0_0_14px_rgba(0,229,255,0.16)] hover:border-[#00E5FF] transition-all cursor-pointer"
          >
            <MapPin className="h-3.5 w-3.5 text-[#00E5FF] shrink-0" />
            <span>{locationLabel}</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          </button>

          {showAllList && (
            <button
              type="button"
              onClick={() => setShowAllList(false)}
              className="text-xs font-extrabold text-[#00E5FF] hover:underline cursor-pointer"
            >
              {t.showLess}
            </button>
          )}
        </div>
      </div>

      {/* Compact Search Bar */}
      {!showAllList && (
        <div className="relative w-full">
          <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-slate-400" />
          <input
            id="input-home-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-2xl border border-white/10 bg-[#131A33] py-2.5 ps-10 pe-10 text-sm text-white placeholder:text-slate-400 focus:border-[#00E5FF]/60 focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 -translate-y-1/2 end-2.5 rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {/* 7-Day Horizontal Date Picker Strip */}
      <DateStrip
        lang={lang}
        days={days}
        selectedDateIso={selectedDateIso}
        onSelectDate={onSelectDate}
        edgeFlush
      />

      {/* Full Filterable Vertical List ("See all" or active search) */}
      {isSearching ? (
        <div className="space-y-4">
          {showAllList && (
            <LocationFilter
              lang={lang}
              selectedDistrict={selectedDistrict}
              selectedSubArea={selectedSubArea}
              activeFeatures={activeFeatures}
              searchQuery={searchQuery}
              onSelectDistrict={onSelectDistrict}
              onSelectSubArea={onSelectSubArea}
              onToggleFeature={onToggleFeature}
              onSearchChange={onSearchChange}
            />
          )}

          {filteredVenues.length > 0 ? (
            <section
              aria-label="All PlayStation VIP lounges"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
            >
              {filteredVenues.map((venue) => (
                <VenueCard
                  key={venue.id}
                  venue={venue}
                  lang={lang}
                  onSelect={(v) => onSelectVenue(v)}
                  onSelectTimeSlot={(v, slotIdx) => onSelectVenue(v, slotIdx)}
                />
              ))}
            </section>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#131A33]/70 py-12 px-6 text-center">
              <Sparkles className="h-9 w-9 text-[#00E5FF]/60 mb-2.5" />
              <h3 className="text-base font-extrabold text-white">{t.noResultsTitle}</h3>
              <p className="mt-1 text-xs text-slate-400 max-w-sm">{t.noResultsSub}</p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-4 rounded-xl bg-[#00E5FF] px-4 py-2 text-xs font-black text-[#0B0F1E] cursor-pointer"
              >
                {t.resetFilters}
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Featured Venue Hero Card (2-line wrapped title, never truncated) */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => onSelectVenue(featuredVenue)}
            id="featured-venue-hero"
            className="group relative h-[185px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#131A33] shadow-[0_16px_40px_-14px_rgba(0,229,255,0.28)] cursor-pointer"
          >
            <VenueImage
              src={featuredVenue.imageUrl}
              alt={lang === 'ar' ? featuredVenue.nameAr : featuredVenue.nameEn}
              accentGradient={featuredVenue.accentGradient}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1E] via-[#0B0F1E]/60 to-black/25" />

            {/* Top Distance & Rating Badges */}
            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/80 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-extrabold text-white tabular-nums">
                <MapPin className="h-3 w-3 text-[#00E5FF]" />
                {t.distanceAway(featuredVenue.distanceKm)}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/80 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] font-bold text-amber-300 tabular-nums">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {featuredVenue.rating.toFixed(1)}
              </span>
            </div>

            {/* Bottom Overlay Content: 2-line wrapped title + Subtitle + See Times CTA */}
            <div className="absolute bottom-3.5 inset-x-3.5 flex items-end justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="text-lg sm:text-2xl font-black text-white leading-snug line-clamp-2">
                  {lang === 'ar' ? featuredVenue.nameAr : featuredVenue.nameEn}
                </h2>
                <p className="mt-1 text-xs sm:text-sm font-bold text-slate-200 tabular-nums">
                  {lang === 'ar'
                    ? `${DISTRICT_MAP[featuredVenue.districtId].ar} • ${t.startingFrom} ${featuredVenue.startingPriceEgp} ${t.egpPerHr}`
                    : `${DISTRICT_MAP[featuredVenue.districtId].en} • ${t.startingFrom} ${featuredVenue.startingPriceEgp} ${t.egpPerHr}`}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectVenue(featuredVenue);
                }}
                className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#00E5FF] px-3.5 py-2 text-xs font-black text-[#0B0F1E] shadow-[0_0_20px_rgba(0,229,255,0.5)] group-hover:brightness-110 transition-all cursor-pointer"
              >
                <span>{t.seeTimes}</span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.section>

          {/* Horizontal "Venues Near You" Carousel (Edge-aligned padding) */}
          <section className="space-y-3" aria-label={t.venuesNearYou}>
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-black text-white">
                {t.venuesNearYou}
              </h2>
              <button
                id="btn-see-all-venues"
                type="button"
                onClick={() => setShowAllList(true)}
                className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00E5FF] hover:underline cursor-pointer"
              >
                <span>{t.seeAll}</span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              key={`venues-carousel-${lang}`}
              className="-mx-3.5 sm:-mx-6 px-4 scroll-px-4 flex overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory gap-3.5 no-scrollbar pb-1"
            >
              {carouselVenues.map((venue) => {
                const district = DISTRICT_MAP[venue.districtId];
                const isAvailable = venue.availableNow > 0;
                return (
                  <article
                    key={venue.id}
                    id={`carousel-venue-${venue.id}`}
                    onClick={() => onSelectVenue(venue)}
                    className="group w-[270px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#131A33] hover:border-[#00E5FF]/50 transition-all cursor-pointer"
                  >
                    {/* Top Venue Photo */}
                    <div className="relative h-[120px] w-full overflow-hidden">
                      <VenueImage
                        src={venue.imageUrl}
                        alt={lang === 'ar' ? venue.nameAr : venue.nameEn}
                        accentGradient={venue.accentGradient}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#131A33] via-transparent to-black/30" />

                      {/* Rating Badge */}
                      <span className="absolute top-2.5 start-2.5 inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/80 backdrop-blur-md border border-white/15 px-2 py-0.5 text-[11px] font-bold text-amber-300 tabular-nums">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {venue.rating.toFixed(1)}
                      </span>

                      {/* Live Availability Pill */}
                      <span
                        className={`absolute bottom-2.5 start-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold backdrop-blur-md ${
                          isAvailable
                            ? 'bg-[#0B0F1E]/85 text-[#00E5FF] border border-[#00E5FF]/45'
                            : 'bg-[#0B0F1E]/85 text-rose-300 border border-rose-500/40'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isAvailable ? 'bg-[#00E5FF] animate-pulse' : 'bg-rose-400'
                          }`}
                        />
                        {t.roomsFreeShort(venue.availableNow)}
                      </span>
                    </div>

                    {/* Clean Card Body */}
                    <div className="p-3 space-y-1">
                      <h3 className="text-sm font-black text-white truncate group-hover:text-[#00E5FF] transition-colors">
                        {lang === 'ar' ? venue.nameAr : venue.nameEn}
                      </h3>
                      <p className="text-xs font-semibold text-slate-400 truncate tabular-nums">
                        {lang === 'ar'
                          ? `${district.ar} • ${venue.distanceKm} ${t.km}`
                          : `${district.en} • ${venue.distanceKm} ${t.km}`}
                      </p>
                      <div className="flex items-center justify-between pt-1 text-xs font-extrabold text-[#00E5FF] tabular-nums">
                        <span>
                          {t.startingFrom} {venue.startingPriceEgp} {t.egpPerHr}
                        </span>
                        <ArrowIcon className="h-4 w-4" />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Quick Actions 2-Column Row */}
          <section className="grid grid-cols-2 gap-3" aria-label="Quick Actions">
            <button
              id="btn-quick-my-bookings"
              type="button"
              onClick={onGoToBookings}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#131A33] p-3.5 text-start hover:border-[#A855F7]/50 transition-all cursor-pointer"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/20 text-[#A855F7]">
                <Ticket className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-black text-white truncate">
                  {t.quickMyBookingsTitle}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {t.quickMyBookingsSub}
                </div>
              </div>
            </button>

            <button
              id="btn-quick-instant-book"
              type="button"
              onClick={() => onSelectVenue(nearestAvailableVenue)}
              className="flex items-center gap-3 rounded-2xl border border-[#00E5FF]/30 bg-gradient-to-br from-[#131A33] to-[#0F2438] p-3.5 text-start hover:border-[#00E5FF]/70 transition-all cursor-pointer"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00E5FF]/20 text-[#00E5FF]">
                <Zap className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-black text-white truncate">
                  {t.quickInstantBookTitle}
                </div>
                <div className="text-[11px] text-slate-300 truncate">
                  {t.quickInstantBookSub}
                </div>
              </div>
            </button>
          </section>
        </>
      )}

      {/* Interactive District & Sub-Area Picker Modal */}
      <AnimatePresence>
        {isLocationPickerOpen && (
          <div
            className="fixed inset-0 z-50 flex h-full items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4 overflow-hidden touch-none safe-top"
            onClick={closeLocationPicker}
          >
            <motion.div
              id="location-picker-modal"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[85dvh] flex flex-col overflow-hidden overscroll-contain rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#131A33] shadow-2xl"
            >
              <div className="shrink-0 flex items-center justify-between border-b border-white/10 px-5 py-4">
                <h3 className="text-base font-black text-white">
                  {t.locationPickerSub}
                </h3>
                <button
                  type="button"
                  onClick={closeLocationPicker}
                  aria-label="Close"
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y scroll-touch p-5 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {CAIRO_DISTRICTS.map((d) => {
                    const active = selectedDistrict === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          onSelectDistrict(d.id);
                          if (d.id === 'all') {
                            closeLocationPicker();
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#00E5FF] text-[#0B0F1E]'
                            : 'border border-white/12 bg-[#0B0F1E] text-slate-200 hover:border-[#00E5FF]/40'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{lang === 'ar' ? d.ar : d.en}</span>
                      </button>
                    );
                  })}
                </div>

                {currentDistrict.subAreas.length > 0 && (
                  <div className="space-y-2 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {currentDistrict.subAreas.map((sub) => {
                        const active = selectedSubArea === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              onSelectSubArea(sub.id);
                              closeLocationPicker();
                            }}
                            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                              active
                                ? 'bg-[#A855F7] text-white'
                                : 'bg-[#0B0F1E] text-slate-300 hover:text-white border border-white/10'
                            }`}
                          >
                            {lang === 'ar' ? sub.ar : sub.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
