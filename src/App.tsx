import { AnimatePresence, motion } from 'framer-motion';
import { Gamepad2, MapPin, Sparkles, Ticket } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CashierDashboard } from './components/CashierDashboard';
import { Header } from './components/Header';
import { LocationFilter } from './components/LocationFilter';
import { MyBookingsDrawer } from './components/MyBookingsDrawer';
import { PitchCustomizerModal } from './components/PitchCustomizerModal';
import { SplashScreen } from './components/SplashScreen';
import { ToastNotification } from './components/ToastNotification';
import { VenueCard } from './components/VenueCard';
import { VenueModal } from './components/VenueModal';
import { getCopy } from './data/translations';
import {
  createInitialGamerPastHistory,
  createInitialPortalReservations,
  DEMO_GAMER_PROFILE,
  INITIAL_VENUES,
} from './data/venues';
import type {
  AppMode,
  BookingDuration,
  BookingRecord,
  DistrictId,
  FeatureFilterId,
  GamerProfile,
  Language,
  PitchConfig,
  PlayerCount,
  ToastAlert,
  Venue,
} from './types';
import { playBookingNotificationSound } from './utils/sound';

const DEFAULT_PITCH_CONFIG: PitchConfig = {
  cafeNameEn: INITIAL_VENUES[0].nameEn,
  cafeNameAr: INITIAL_VENUES[0].nameAr,
  districtId: INITIAL_VENUES[0].districtId,
  subAreaEn: INITIAL_VENUES[0].subAreaEn,
  subAreaAr: INITIAL_VENUES[0].subAreaAr,
  isCustomized: false,
};

const PITCH_STORAGE_KEY = 'yalla-cyber-pitch-config-v1';

function loadPitchConfig(): PitchConfig {
  try {
    const raw = localStorage.getItem(PITCH_STORAGE_KEY);
    if (!raw) return DEFAULT_PITCH_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PitchConfig>;
    if (!parsed.cafeNameEn || !parsed.districtId) return DEFAULT_PITCH_CONFIG;
    return { ...DEFAULT_PITCH_CONFIG, ...parsed };
  } catch {
    return DEFAULT_PITCH_CONFIG;
  }
}

interface SimulatedBookingTemplate {
  gamerNameAr: string;
  gamerNameEn: string;
  phone: string;
  roomType: 'open' | 'vip';
  roomLabelAr: string;
  roomLabelEn: string;
  consoleLabel: string;
  playerCount: PlayerCount;
  duration: BookingDuration;
  hourlyRateEgp: number;
  slotAr: string;
  slotEn: string;
}

const SIMULATED_BOOKINGS: SimulatedBookingTemplate[] = [
  {
    gamerNameAr: 'أحمد سامي',
    gamerNameEn: 'Ahmed Samy',
    phone: '0102 884 3190',
    roomType: 'vip',
    roomLabelAr: 'غرفة VIP 2 (PS5 Pro)',
    roomLabelEn: 'VIP Room 2 (PS5 Pro)',
    consoleLabel: 'PS5 Pro',
    playerCount: 4,
    duration: 'open',
    hourlyRateEgp: 165,
    slotAr: '9:00 م',
    slotEn: '9:00 PM',
  },
  {
    gamerNameAr: 'عمر خالد',
    gamerNameEn: 'Omar Khaled',
    phone: '0114 502 6711',
    roomType: 'open',
    roomLabelAr: 'PS5 صالة 4',
    roomLabelEn: 'PS5 Open 4',
    consoleLabel: 'PS5',
    playerCount: 2,
    duration: 2,
    hourlyRateEgp: 95,
    slotAr: '9:30 م',
    slotEn: '9:30 PM',
  },
  {
    gamerNameAr: 'مصطفى هاني',
    gamerNameEn: 'Mostafa Hany',
    phone: '0127 910 4425',
    roomType: 'vip',
    roomLabelAr: 'غرفة VIP 3 (PS5 Pro)',
    roomLabelEn: 'VIP Room 3 (PS5 Pro)',
    consoleLabel: 'PS5 Pro',
    playerCount: 2,
    duration: 'open',
    hourlyRateEgp: 165,
    slotAr: '10:00 م',
    slotEn: '10:00 PM',
  },
  {
    gamerNameAr: 'زياد محمد',
    gamerNameEn: 'Ziad Mohamed',
    phone: '0109 331 5904',
    roomType: 'open',
    roomLabelAr: 'PS5 صالة 1',
    roomLabelEn: 'PS5 Open 1',
    consoleLabel: 'PS5',
    playerCount: 1,
    duration: 3,
    hourlyRateEgp: 70,
    slotAr: '10:30 م',
    slotEn: '10:30 PM',
  },
];

export function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [mode, setMode] = useState<AppMode>('gamer');
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [splashKey, setSplashKey] = useState<number>(0);

  // Simulated Logged-In Gamer Account
  const [gamer, setGamer] = useState<GamerProfile>(DEMO_GAMER_PROFILE);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState<boolean>(false);
  const [gamerActiveBookings, setGamerActiveBookings] = useState<BookingRecord[]>([]);
  const [gamerPastHistory, setGamerPastHistory] = useState<BookingRecord[]>(
    createInitialGamerPastHistory
  );

  // Filters
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictId>('all');
  const [selectedSubArea, setSelectedSubArea] = useState<string>('all');
  const [activeFeatures, setActiveFeatures] = useState<FeatureFilterId[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Pitch Customizer
  const [pitchConfig, setPitchConfig] = useState<PitchConfig>(loadPitchConfig);
  const [isPitchModalOpen, setIsPitchModalOpen] = useState<boolean>(false);

  // Venue detail modal
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null);

  // Strict Reservations-Only Cafe Portal state
  const [portalReservations, setPortalReservations] = useState<BookingRecord[]>(
    createInitialPortalReservations
  );
  const [cashierUnreadCount, setCashierUnreadCount] = useState<number>(0);
  const simCounterRef = useRef<number>(0);

  // Toast alert
  const [toast, setToast] = useState<ToastAlert | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = getCopy(lang);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(PITCH_STORAGE_KEY, JSON.stringify(pitchConfig));
    } catch {
      // ignore storage errors
    }
  }, [pitchConfig]);

  const showToast = useCallback((next: Omit<ToastAlert, 'id'>) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ ...next, id: `toast-${Date.now()}` });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4500);
  }, []);

  // Merge pitch customizer into featured #1 venue
  const venues = useMemo<Venue[]>(() => {
    const activeCount = portalReservations.filter((r) => r.status === 'active').length;
    const openEstimate = Math.max(1, 6 - activeCount);
    return INITIAL_VENUES.map((v, idx) => {
      if (idx !== 0) return v;
      return {
        ...v,
        nameEn: pitchConfig.cafeNameEn,
        nameAr: pitchConfig.cafeNameAr,
        districtId: pitchConfig.districtId,
        subAreaEn: pitchConfig.subAreaEn,
        subAreaAr: pitchConfig.subAreaAr,
        availableNow: openEstimate,
      };
    });
  }, [pitchConfig, portalReservations]);

  const selectedVenue = useMemo(
    () => venues.find((v) => v.id === selectedVenueId) ?? null,
    [venues, selectedVenueId]
  );

  const filteredVenues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return venues.filter((v) => {
      if (selectedDistrict !== 'all' && v.districtId !== selectedDistrict) return false;
      if (
        selectedDistrict !== 'all' &&
        selectedSubArea !== 'all' &&
        v.subAreaId !== selectedSubArea
      ) {
        if (!(v.isFeatured && pitchConfig.isCustomized)) {
          return false;
        }
      }
      if (activeFeatures.includes('ps5') && !v.consoles.some((c) => c.startsWith('PS5'))) {
        return false;
      }
      if (activeFeatures.includes('vip') && !v.hasVipRooms) return false;
      if (activeFeatures.includes('available') && v.availableNow === 0) return false;
      if (activeFeatures.includes('hz120') && !v.has120Hz) return false;

      if (q) {
        const haystack = [
          v.nameEn,
          v.nameAr,
          v.subAreaEn,
          v.subAreaAr,
          v.addressEn,
          v.addressAr,
          ...v.games,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    venues,
    selectedDistrict,
    selectedSubArea,
    activeFeatures,
    searchQuery,
    pitchConfig.isCustomized,
  ]);

  const totalOpenConsoles = useMemo(
    () => filteredVenues.reduce((sum, v) => sum + v.availableNow, 0),
    [filteredVenues]
  );

  const handleSelectDistrict = (districtId: DistrictId) => {
    setSelectedDistrict(districtId);
    setSelectedSubArea('all');
  };

  const handleToggleFeature = (featureId: FeatureFilterId) => {
    setActiveFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((f) => f !== featureId) : [...prev, featureId]
    );
  };

  const handleResetFilters = () => {
    setSelectedDistrict('all');
    setSelectedSubArea('all');
    setActiveFeatures([]);
    setSearchQuery('');
  };

  const handleReplayIntro = () => {
    setSplashKey((k) => k + 1);
    setShowSplash(true);
  };

  const handleModeChange = (nextMode: AppMode) => {
    setMode(nextMode);
    if (nextMode === 'cashier') {
      setCashierUnreadCount(0);
    }
  };

  // Live sync from Gamer 3-Step Booking -> My Bookings + Cafe Reservations Portal
  const handleConfirmBooking = useCallback(
    (booking: BookingRecord) => {
      playBookingNotificationSound();
      setGamerActiveBookings((prev) => [booking, ...prev]);
      setPortalReservations((prev) => [booking, ...prev]);
      setGamer((prev) => ({ ...prev, loyaltyPoints: prev.loyaltyPoints + 20 }));
      setCashierUnreadCount((prev) => prev + 1);

      showToast({
        title: t.newAppBookingToastTitle,
        subtitle: t.simulatedBookingDetail(
          lang === 'ar' ? booking.roomLabelAr : booking.roomLabelEn,
          booking.timeSlot
        ),
        tone: 'cyan',
      });
    },
    [lang, showToast, t]
  );

  // Cafe Portal: Check-In & Start Session
  const handleCheckInAndStart = (reservationId: string) => {
    setPortalReservations((prev) =>
      prev.map((r) =>
        r.id === reservationId ? { ...r, status: 'active', startedAt: Date.now() } : r
      )
    );
  };

  // Cafe Portal: End Session & Checkout -> moves to Completed Log + syncs to Gamer Past History if it's Karim
  const handleEndAndCheckout = (
    reservationId: string,
    actualDurationSec: number,
    finalEgp: number
  ) => {
    const target = portalReservations.find((r) => r.id === reservationId);
    setPortalReservations((prev) =>
      prev.map((r) =>
        r.id === reservationId
          ? {
              ...r,
              status: 'completed',
              endedAt: Date.now(),
              actualDurationSec,
              finalEgp,
              dateLabelAr: 'النهاردة',
              dateLabelEn: 'Today',
            }
          : r
      )
    );

    if (target && target.gamerPhone === gamer.phone) {
      setGamerActiveBookings((prev) => prev.filter((b) => b.id !== reservationId));
      setGamerPastHistory((prev) => [
        {
          ...target,
          status: 'completed',
          actualDurationSec,
          finalEgp,
          dateLabelAr: 'النهاردة',
          dateLabelEn: 'Today',
        },
        ...prev,
      ]);
    }
  };

  // Simulate New App Booking (includes Player Count & Open Time examples)
  const handleSimulateNewBooking = () => {
    playBookingNotificationSound();
    const idx = simCounterRef.current++;
    const tpl = SIMULATED_BOOKINGS[idx % SIMULATED_BOOKINGS.length];
    const code = `YC-${Math.floor(1000 + Math.random() * 9000)}`;
    const slot = lang === 'ar' ? tpl.slotAr : tpl.slotEn;

    const newRes: BookingRecord = {
      id: `sim-${Date.now()}`,
      code,
      venueId: 'arena-x-korba',
      venueNameEn: pitchConfig.cafeNameEn,
      venueNameAr: pitchConfig.cafeNameAr,
      roomId: tpl.roomType === 'vip' ? 'ax-vip' : 'ax-open',
      roomType: tpl.roomType,
      roomLabelEn: tpl.roomLabelEn,
      roomLabelAr: tpl.roomLabelAr,
      consoleLabel: tpl.consoleLabel,
      playerCount: tpl.playerCount,
      playMode: tpl.playerCount === 1 ? 'single' : 'multi',
      timeSlot: slot,
      duration: tpl.duration,
      hourlyRateEgp: tpl.hourlyRateEgp,
      estimatedTotalEgp: tpl.duration === 'open' ? null : tpl.hourlyRateEgp * tpl.duration,
      gamerNameEn: tpl.gamerNameEn,
      gamerNameAr: tpl.gamerNameAr,
      gamerPhone: tpl.phone,
      status: 'incoming',
      createdAt: Date.now(),
    };

    setPortalReservations((prev) => [newRes, ...prev]);

    showToast({
      title: t.newAppBookingToastTitle,
      subtitle: t.simulatedBookingDetail(
        lang === 'ar' ? newRes.roomLabelAr : newRes.roomLabelEn,
        slot
      ),
      tone: 'purple',
    });
  };

  return (
    <div className="min-h-[100dvh] w-full max-w-full overflow-x-hidden bg-[#0B0F1E] text-slate-100 flex flex-col">
      {/* 1.6s Animated Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <SplashScreen key={splashKey} onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {/* Top Sticky Header with My Bookings + Dual-Mode Switcher */}
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        mode={mode}
        onChangeMode={handleModeChange}
        onReplayIntro={handleReplayIntro}
        onOpenPitchCustomizer={() => setIsPitchModalOpen(true)}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        gamer={gamer}
        activeGamerBookingsCount={gamerActiveBookings.length}
        isPitchCustomized={pitchConfig.isCustomized}
        cashierUnreadCount={cashierUnreadCount}
      />

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl min-w-0 flex-1 px-3.5 sm:px-6 pt-5 pb-14 safe-bottom">
        {mode === 'gamer' ? (
          <motion.div
            key="gamer-view"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            {/* Compact Mobile-First Hero */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#131A33] via-[#121831] to-[#1A1338] p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                    {t.heroTitle}{' '}
                    <span className="text-[#00E5FF]">{t.heroHighlight}</span>
                  </h1>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.heroSubtitle}
                  </p>
                </div>

                {/* Live Cairo Stats Pills */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3 py-1.5 text-xs font-extrabold text-[#00E5FF] tabular-nums">
                    <Gamepad2 className="h-3.5 w-3.5" />
                    {t.statsOpenNow(totalOpenConsoles)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B0F1E]/75 px-3 py-1.5 text-xs font-bold text-slate-200 tabular-nums">
                    <MapPin className="h-3.5 w-3.5 text-[#A855F7]" />
                    {t.statsVenues(filteredVenues.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsMyBookingsOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#A855F7]/40 bg-[#A855F7]/15 px-3 py-1.5 text-xs font-extrabold text-purple-200 hover:bg-[#A855F7]/25 cursor-pointer"
                  >
                    <Ticket className="h-3.5 w-3.5 text-[#00E5FF]" />
                    <span>
                      {lang === 'ar' ? gamer.nameAr : gamer.nameEn} • {gamer.loyaltyPoints} pts
                    </span>
                  </button>
                </div>
              </div>
            </section>

            {/* Two-Level Cairo Location Filter + Quick Feature Chips */}
            <LocationFilter
              lang={lang}
              selectedDistrict={selectedDistrict}
              selectedSubArea={selectedSubArea}
              activeFeatures={activeFeatures}
              searchQuery={searchQuery}
              onSelectDistrict={handleSelectDistrict}
              onSelectSubArea={setSelectedSubArea}
              onToggleFeature={handleToggleFeature}
              onSearchChange={setSearchQuery}
            />

            {/* Venues Grid */}
            {filteredVenues.length > 0 ? (
              <section
                aria-label="PlayStation cafes directory"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {filteredVenues.map((venue) => (
                  <VenueCard
                    key={venue.id}
                    venue={venue}
                    lang={lang}
                    isPitchCustomized={venue.isFeatured && pitchConfig.isCustomized}
                    onSelect={(v) => setSelectedVenueId(v.id)}
                  />
                ))}
              </section>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#131A33]/70 py-14 px-6 text-center">
                <Sparkles className="h-10 w-10 text-[#00E5FF]/60 mb-3" />
                <h3 className="text-base font-extrabold text-white">{t.noResultsTitle}</h3>
                <p className="mt-1 text-xs text-slate-400 max-w-sm">{t.noResultsSub}</p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 rounded-xl bg-[#00E5FF] px-4 py-2 text-xs font-black text-[#0B0F1E] cursor-pointer"
                >
                  {t.resetFilters}
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="cashier-view"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <CashierDashboard
              lang={lang}
              pitchConfig={pitchConfig}
              reservations={portalReservations}
              onCheckInAndStart={handleCheckInAndStart}
              onEndAndCheckout={handleEndAndCheckout}
              onSimulateNewBooking={handleSimulateNewBooking}
            />
          </motion.div>
        )}
      </main>

      {/* Detailed Venue Profile & 3-Step Instant Booking Modal */}
      {selectedVenue && (
        <VenueModal
          key={selectedVenue.id}
          venue={selectedVenue}
          lang={lang}
          gamer={gamer}
          onClose={() => setSelectedVenueId(null)}
          onConfirmBooking={handleConfirmBooking}
          onJumpToCashier={() => handleModeChange('cashier')}
        />
      )}

      {/* Logged-In Gamer Account & My Bookings Drawer */}
      <MyBookingsDrawer
        isOpen={isMyBookingsOpen}
        lang={lang}
        gamer={gamer}
        activeBookings={gamerActiveBookings}
        pastBookings={gamerPastHistory}
        onClose={() => setIsMyBookingsOpen(false)}
      />

      {/* Pitch Customizer Modal */}
      {isPitchModalOpen && (
        <PitchCustomizerModal
          isOpen={isPitchModalOpen}
          lang={lang}
          config={pitchConfig}
          onClose={() => setIsPitchModalOpen(false)}
          onApply={(next) => {
            setPitchConfig(next);
            showToast({
              title: lang === 'ar' ? 'تم تخصيص العرض بنجاح ✨' : 'Pitch Preview Updated ✨',
              subtitle:
                lang === 'ar'
                  ? `${next.cafeNameAr} — ${next.subAreaAr}`
                  : `${next.cafeNameEn} — ${next.subAreaEn}`,
              tone: 'emerald',
            });
          }}
          onReset={() => setPitchConfig(DEFAULT_PITCH_CONFIG)}
        />
      )}

      {/* Live Glowing Toast Notification */}
      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
