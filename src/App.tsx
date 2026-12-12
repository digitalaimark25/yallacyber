import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CashierDashboard } from './components/CashierDashboard';
import { ExploreHome } from './components/ExploreHome';
import { Header } from './components/Header';
import { InstallGate } from './components/InstallGate';
import { MyBookingsView } from './components/MyBookingsView';
import { PitchCustomizerModal } from './components/PitchCustomizerModal';
import { SplashScreen } from './components/SplashScreen';
import { ToastNotification } from './components/ToastNotification';
import { VenueModal } from './components/VenueModal';
import { getCopy } from './data/translations';
import {
  createInitialGamerPastHistory,
  createInitialPortalReservations,
  createInitialVenueLoyalty,
  DEMO_GAMER_PROFILE,
  INITIAL_VENUES,
} from './data/venues';
import type {
  ActiveTab,
  BookingDuration,
  BookingRecord,
  ControllerCount,
  DistrictId,
  FeatureFilterId,
  GamerProfile,
  Language,
  PitchConfig,
  PlayMode,
  ToastAlert,
  Venue,
  VenueLoyalty,
} from './types';
import { playBookingNotificationSound } from './utils/sound';
import { getNext7Days } from './utils/dates';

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
  roomType: 'vip';
  roomLabelAr: string;
  roomLabelEn: string;
  consoleLabel: string;
  playMode: PlayMode;
  controllerCount: ControllerCount;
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
    playMode: 'multi',
    controllerCount: 4,
    duration: 'open',
    hourlyRateEgp: 130,
    slotAr: '9:00 م',
    slotEn: '9:00 PM',
  },
  {
    gamerNameAr: 'عمر خالد',
    gamerNameEn: 'Omar Khaled',
    phone: '0114 502 6711',
    roomType: 'vip',
    roomLabelAr: 'غرفة VIP 3 (PS5)',
    roomLabelEn: 'VIP Room 3 (PS5)',
    consoleLabel: 'PS5',
    playMode: 'single',
    controllerCount: 2,
    duration: 2,
    hourlyRateEgp: 90,
    slotAr: '9:30 م',
    slotEn: '9:30 PM',
  },
  {
    gamerNameAr: 'مصطفى هاني',
    gamerNameEn: 'Mostafa Hany',
    phone: '0127 910 4425',
    roomType: 'vip',
    roomLabelAr: 'غرفة VIP 1 (PS5 Pro)',
    roomLabelEn: 'VIP Room 1 (PS5 Pro)',
    consoleLabel: 'PS5 Pro',
    playMode: 'single',
    controllerCount: 2,
    duration: 'open',
    hourlyRateEgp: 90,
    slotAr: '10:00 م',
    slotEn: '10:00 PM',
  },
  {
    gamerNameAr: 'زياد محمد',
    gamerNameEn: 'Ziad Mohamed',
    phone: '0109 331 5904',
    roomType: 'vip',
    roomLabelAr: 'غرفة VIP 2 (عزل صوت)',
    roomLabelEn: 'VIP Room 2 (Soundproof)',
    consoleLabel: 'PS5',
    playMode: 'multi',
    controllerCount: 4,
    duration: 3,
    hourlyRateEgp: 130,
    slotAr: '10:30 م',
    slotEn: '10:30 PM',
  },
];

export function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore');
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [splashKey, setSplashKey] = useState<number>(0);

  // Simulated Logged-In Gamer Account, Per-Venue Loyalty, Wallet & Referrals
  const [gamer] = useState<GamerProfile>(DEMO_GAMER_PROFILE);
  const [gamerActiveBookings, setGamerActiveBookings] = useState<BookingRecord[]>([]);
  const [gamerPastHistory, setGamerPastHistory] = useState<BookingRecord[]>(
    createInitialGamerPastHistory
  );
  const [venueLoyalty, setVenueLoyalty] = useState<VenueLoyalty[]>(
    createInitialVenueLoyalty
  );
  const [walletBalanceEgp, setWalletBalanceEgp] = useState<number>(100);
  const [referralCount, setReferralCount] = useState<number>(3);
  const referralCode = 'KARIM25';

  // Filters
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictId>('all');
  const [selectedSubArea, setSelectedSubArea] = useState<string>('all');
  const [activeFeatures, setActiveFeatures] = useState<FeatureFilterId[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Pitch Customizer
  const [pitchConfig, setPitchConfig] = useState<PitchConfig>(loadPitchConfig);
  const [isPitchModalOpen, setIsPitchModalOpen] = useState<boolean>(false);

  // 7-Day Date Strip & Venue detail modal
  const days = useMemo(() => getNext7Days(), []);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(() => getNext7Days()[0].iso);
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null);
  const [preselectedSlotIdx, setPreselectedSlotIdx] = useState<number>(0);

  // Strict Reservations-Only Cafe Portal state
  const [portalReservations, setPortalReservations] = useState<BookingRecord[]>(
    createInitialPortalReservations
  );
  const [portalUnreadCount, setPortalUnreadCount] = useState<number>(0);
  const simCounterRef = useRef<number>(0);

  // Toast alert
  const [toast, setToast] = useState<ToastAlert | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const mainScrollRef = useRef<HTMLElement | null>(null);
  const [isPortalModalOpen, setIsPortalModalOpen] = useState<boolean>(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(false);

  // Mandatory Install Gate for non-standalone mobile browsers (bypassed on desktop > 768px)
  const [installPromptEvent, setInstallPromptEvent] = useState<
    (Event & {
      prompt: () => Promise<void>;
      userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
    }) | null
  >(null);
  const [mobileBrowserPlatform, setMobileBrowserPlatform] = useState<'ios' | 'android' | null>(
    () => {
      if (typeof window === 'undefined') return null;
      const isDesktopWidth = window.innerWidth > 768;
      if (isDesktopWidth) return null;
      const ua = window.navigator.userAgent;
      const isIos = /iPhone|iPad|iPod/i.test(ua);
      const isAndroid = /Android/i.test(ua);
      if (!isIos && !isAndroid) return null;
      const isStandalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
      if (isStandalone) return null;
      return isIos ? 'ios' : 'android';
    }
  );

  useEffect(() => {
    const checkGate = () => {
      if (window.innerWidth > 768) {
        setMobileBrowserPlatform(null);
        return;
      }
      const ua = window.navigator.userAgent;
      const isIos = /iPhone|iPad|iPod/i.test(ua);
      const isAndroid = /Android/i.test(ua);
      if (!isIos && !isAndroid) {
        setMobileBrowserPlatform(null);
        return;
      }
      const isStandalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
      setMobileBrowserPlatform(isStandalone ? null : isIos ? 'ios' : 'android');
    };

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPromptEvent(
        e as Event & {
          prompt: () => Promise<void>;
          userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
        }
      );
    };

    window.addEventListener('resize', checkGate);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => {
      window.removeEventListener('resize', checkGate);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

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

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'portal') {
      setPortalUnreadCount(0);
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const resetWindowScroll = () => {
      if (window.scrollY !== 0 || window.scrollX !== 0) {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('focusout', resetWindowScroll);
    window.addEventListener('scroll', resetWindowScroll, { passive: true });
    return () => {
      window.removeEventListener('focusout', resetWindowScroll);
      window.removeEventListener('scroll', resetWindowScroll);
    };
  }, []);

  // Live sync from Gamer Paymob Checkout -> My Bookings + Cafe Reservations Portal + Per-Venue Loyalty + Wallet
  const handleConfirmBooking = useCallback(
    (booking: BookingRecord) => {
      playBookingNotificationSound();
      setGamerActiveBookings((prev) => [booking, ...prev]);
      setPortalReservations((prev) => [booking, ...prev]);

      if (booking.walletUsedEgp && booking.walletUsedEgp > 0) {
        setWalletBalanceEgp((prev) => Math.max(0, prev - (booking.walletUsedEgp ?? 0)));
      }

      const addedHours = booking.duration === 'open' ? 1 : booking.duration;
      setVenueLoyalty((prev) => {
        const exists = prev.some((v) => v.venueId === booking.venueId);
        if (!exists) {
          return [
            {
              venueId: booking.venueId,
              venueNameEn: booking.venueNameEn,
              venueNameAr: booking.venueNameAr,
              hoursPlayed: addedHours,
            },
            ...prev,
          ];
        }
        return prev.map((v) => {
          if (v.venueId !== booking.venueId) return v;
          const afterRedeem = booking.freeHourRedeemed
            ? Math.max(0, v.hoursPlayed - 10)
            : v.hoursPlayed;
          return { ...v, hoursPlayed: afterRedeem + addedHours };
        });
      });

      setPortalUnreadCount((prev) => prev + 1);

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

  const handleCopyReferralCode = useCallback(() => {
    try {
      navigator.clipboard?.writeText(referralCode);
    } catch {
      // ignore clipboard errors
    }
    showToast({
      title: t.copiedToastTitle,
      subtitle: t.copiedToastSub,
      tone: 'emerald',
    });
  }, [referralCode, showToast, t]);

  const handleSimulateReferral = useCallback(() => {
    playBookingNotificationSound();
    setReferralCount((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        setWalletBalanceEgp((w) => w + 100);
        showToast({
          title: t.referralRewardToastTitle,
          subtitle: t.referralRewardToastSub,
          tone: 'emerald',
        });
        return 0;
      }
      showToast({
        title: t.referralProgressLabel(next),
        subtitle: t.referralSubtitle(5 - next),
        tone: 'purple',
      });
      return next;
    });
  }, [showToast, t]);

  // Cafe Portal: Check-In & Start Session
  const handleCheckInAndStart = (reservationId: string) => {
    setPortalReservations((prev) =>
      prev.map((r) =>
        r.id === reservationId ? { ...r, status: 'active', startedAt: Date.now() } : r
      )
    );
  };

  // Cafe Portal: End Session & Checkout -> moves to Completed Log + syncs to Gamer Past History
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

  // Simulate New App Booking (uses Single = 2 Controllers / Multi = 4 Controllers & Open Time)
  const handleSimulateNewBooking = () => {
    playBookingNotificationSound();
    const idx = simCounterRef.current++;
    const tpl = SIMULATED_BOOKINGS[idx % SIMULATED_BOOKINGS.length];
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const code = `YC-${pin}`;
    const slot = lang === 'ar' ? tpl.slotAr : tpl.slotEn;

    const newRes: BookingRecord = {
      id: `sim-${Date.now()}`,
      code,
      pin,
      venueId: 'arena-x-korba',
      venueNameEn: pitchConfig.cafeNameEn,
      venueNameAr: pitchConfig.cafeNameAr,
      roomId: tpl.roomType === 'vip' ? 'ax-vip' : 'ax-open',
      roomType: tpl.roomType,
      roomLabelEn: tpl.roomLabelEn,
      roomLabelAr: tpl.roomLabelAr,
      consoleLabel: tpl.consoleLabel,
      controllerCount: tpl.controllerCount,
      playMode: tpl.playMode,
      bookingDateIso: days[0].iso,
      bookingDateLabelEn: days[0].fullLabelEn,
      bookingDateLabelAr: days[0].fullLabelAr,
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
      subtitle: `${t.simulatedBookingDetail(
        lang === 'ar' ? newRes.roomLabelAr : newRes.roomLabelEn,
        slot
      )} (Demo PIN: ${pin})`,
      tone: 'purple',
    });
  };

  const isAnyModalOpen =
    Boolean(selectedVenue) ||
    isPitchModalOpen ||
    isPortalModalOpen ||
    isLocationModalOpen;

  if (mobileBrowserPlatform) {
    return (
      <div className="h-full w-full flex flex-col overflow-hidden bg-[#0B0F1E] text-slate-100">
        <AnimatePresence>
          {showSplash && (
            <SplashScreen key={splashKey} onComplete={() => setShowSplash(false)} />
          )}
        </AnimatePresence>
        <InstallGate
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
          platform={mobileBrowserPlatform}
          installPromptEvent={installPromptEvent}
        />
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col overflow-hidden bg-[#0B0F1E] text-slate-100">
      {/* 1.6s Animated Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <SplashScreen key={splashKey} onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {/* Slim Single-Row Header */}
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        onReplayIntro={handleReplayIntro}
        onOpenPitchCustomizer={() => setIsPitchModalOpen(true)}
        onSimulateReferral={handleSimulateReferral}
        isPitchCustomized={pitchConfig.isCustomized}
      />

      {/* Main Scrollable Feed */}
      <main
        ref={mainScrollRef}
        className={`flex-1 min-h-0 w-full scroll-touch ${
          isAnyModalOpen
            ? 'overflow-hidden'
            : 'overflow-y-auto overflow-x-hidden overscroll-y-contain'
        }`}
      >
        <div
          className="mx-auto w-full max-w-6xl min-w-0 px-3.5 sm:px-6 pb-[120px]"
          style={{ paddingTop: 'calc(max(12px, env(safe-area-inset-top)) + 64px)' }}
        >
          {activeTab === 'explore' && (
            <motion.div
              key="tab-explore"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ExploreHome
                lang={lang}
                gamer={gamer}
                venues={venues}
                filteredVenues={filteredVenues}
                days={days}
                selectedDateIso={selectedDateIso}
                onSelectDate={setSelectedDateIso}
                selectedDistrict={selectedDistrict}
                selectedSubArea={selectedSubArea}
                activeFeatures={activeFeatures}
                searchQuery={searchQuery}
                onSelectDistrict={handleSelectDistrict}
                onSelectSubArea={setSelectedSubArea}
                onToggleFeature={handleToggleFeature}
                onSearchChange={setSearchQuery}
                onResetFilters={handleResetFilters}
                onSelectVenue={(v, slotIdx) => {
                  setPreselectedSlotIdx(slotIdx ?? 0);
                  setSelectedVenueId(v.id);
                }}
                onGoToBookings={() => handleSelectTab('bookings')}
                onLocationModalChange={setIsLocationModalOpen}
              />
            </motion.div>
          )}

          {activeTab === 'bookings' && (
            <motion.div
              key="tab-bookings"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MyBookingsView
                lang={lang}
                gamer={gamer}
                activeBookings={gamerActiveBookings}
                pastBookings={gamerPastHistory}
                venueLoyalty={venueLoyalty}
                walletBalanceEgp={walletBalanceEgp}
                referralCode={referralCode}
                referralCount={referralCount}
                onClaimFreeHour={(venueId) => {
                  setPreselectedSlotIdx(0);
                  setSelectedVenueId(venueId);
                }}
                onCopyReferralCode={handleCopyReferralCode}
                onSimulateReferral={handleSimulateReferral}
              />
            </motion.div>
          )}

          {activeTab === 'portal' && (
            <motion.div
              key="tab-portal"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CashierDashboard
                lang={lang}
                pitchConfig={pitchConfig}
                reservations={portalReservations}
                onCheckInAndStart={handleCheckInAndStart}
                onEndAndCheckout={handleEndAndCheckout}
                onSimulateNewBooking={handleSimulateNewBooking}
                onModalOpenChange={setIsPortalModalOpen}
              />
            </motion.div>
          )}
        </div>
      </main>

      {/* Fixed Bottom Navigation Bar */}
      <BottomNav
        lang={lang}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        activeBookingsCount={gamerActiveBookings.length}
        portalUnreadCount={portalUnreadCount}
      />

      {/* Detailed Venue Profile, Deposit Checkout & Private Room Booking Modal */}
      {selectedVenue && (
        <VenueModal
          key={`${selectedVenue.id}-${preselectedSlotIdx}`}
          venue={selectedVenue}
          lang={lang}
          gamer={gamer}
          days={days}
          selectedDateIso={selectedDateIso}
          onSelectDate={setSelectedDateIso}
          initialTimeSlotIdx={preselectedSlotIdx}
          walletBalanceEgp={walletBalanceEgp}
          venueLoyaltyHours={
            venueLoyalty.find((v) => v.venueId === selectedVenue.id)?.hoursPlayed ?? 0
          }
          onClose={() => setSelectedVenueId(null)}
          onConfirmBooking={handleConfirmBooking}
          onJumpToCashier={() => handleSelectTab('portal')}
        />
      )}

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
