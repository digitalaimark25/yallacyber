import { AnimatePresence, motion } from 'framer-motion';
import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  Clock,
  Crown,
  Gamepad2,
  History,
  Infinity as InfinityIcon,
  KeyRound,
  MapPin,
  Phone,
  Play,
  Receipt,
  Square,
  TrendingUp,
  User,
  Users,
  X,
  AlertCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DISTRICT_MAP } from '../data/locations';
import { getCopy } from '../data/translations';
import type { BookingRecord, Language, PitchConfig } from '../types';

interface CashierDashboardProps {
  lang: Language;
  pitchConfig: PitchConfig;
  reservations: BookingRecord[];
  onCheckInAndStart: (reservationId: string) => void;
  onEndAndCheckout: (
    reservationId: string,
    actualDurationSec: number,
    finalEgp: number
  ) => void;
  onSimulateNewBooking: () => void;
  onModalOpenChange?: (isOpen: boolean) => void;
}

function formatTimer(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

function formatHumanDuration(sec: number, lang: Language): string {
  const totalMins = Math.max(1, Math.round(sec / 60));
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (lang === 'ar') {
    if (hrs === 0) return `${mins} دقيقة`;
    if (mins === 0) return hrs === 1 ? 'ساعة' : hrs === 2 ? 'ساعتين' : `${hrs} ساعات`;
    return `${hrs} س ${mins} د`;
  }
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
}

function computeMinuteBill(startedAt: number | undefined, hourlyRateEgp: number, nowMs: number): number {
  if (!startedAt) return 0;
  const elapsedSec = Math.max(0, Math.floor((nowMs - startedAt) / 1000));
  const billedMinutes = Math.max(1, Math.ceil(elapsedSec / 60));
  return Math.ceil((billedMinutes / 60) * hourlyRateEgp);
}

export function CashierDashboard({
  lang,
  pitchConfig,
  reservations,
  onCheckInAndStart,
  onEndAndCheckout,
  onSimulateNewBooking,
  onModalOpenChange,
}: CashierDashboardProps) {
  const t = getCopy(lang);
  const [now, setNow] = useState<number>(() => Date.now());
  const [receipt, setReceipt] = useState<BookingRecord | null>(null);

  // Anti-abuse 4-digit PIN verification modal state
  const [pinTarget, setPinTarget] = useState<BookingRecord | null>(null);
  const [pinDigits, setPinDigits] = useState<[string, string, string, string]>(['', '', '', '']);
  const [pinError, setPinError] = useState<boolean>(false);
  const [shakeKey, setShakeKey] = useState<number>(0);
  const pinInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    onModalOpenChange?.(Boolean(receipt || pinTarget));
  }, [receipt, pinTarget, onModalOpenChange]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (pinTarget) {
      window.setTimeout(() => {
        pinInputRefs.current[0]?.focus();
      }, 80);
    }
  }, [pinTarget]);

  const openPinModal = (res: BookingRecord) => {
    setPinTarget(res);
    setPinDigits(['', '', '', '']);
    setPinError(false);
  };

  const closePinModal = () => {
    setPinTarget(null);
    setPinDigits(['', '', '', '']);
    setPinError(false);
  };

  const verifyPinCode = (candidateDigits: [string, string, string, string]) => {
    if (!pinTarget) return;
    const entered = candidateDigits.join('');
    if (entered.length < 4) return;
    if (entered === pinTarget.pin) {
      const targetId = pinTarget.id;
      closePinModal();
      onCheckInAndStart(targetId);
    } else {
      setPinError(true);
      setShakeKey((k) => k + 1);
    }
  };

  const handlePinDigitChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    const next: [string, string, string, string] = [...pinDigits] as [
      string,
      string,
      string,
      string,
    ];
    next[index] = digit;
    setPinDigits(next);
    setPinError(false);
    if (digit && index < 3) {
      pinInputRefs.current[index + 1]?.focus();
    }
    if (digit && index === 3 && next.every((d) => d.length === 1)) {
      verifyPinCode(next);
    }
  };

  const handlePinKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !pinDigits[index] && index > 0) {
      pinInputRefs.current[index - 1]?.focus();
    } else if (e.key === 'Enter') {
      verifyPinCode(pinDigits);
    }
  };

  const handlePinPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (pasted.length === 4) {
      e.preventDefault();
      const next: [string, string, string, string] = [
        pasted[0],
        pasted[1],
        pasted[2],
        pasted[3],
      ];
      setPinDigits(next);
      setPinError(false);
      verifyPinCode(next);
    }
  };

  const district = DISTRICT_MAP[pitchConfig.districtId];

  const incomingList = reservations.filter((r) => r.status === 'incoming');
  const activeList = reservations.filter((r) => r.status === 'active');
  const completedList = reservations.filter((r) => r.status === 'completed');

  const completedRevenue = completedList.reduce(
    (sum, r) => sum + (r.finalEgp ?? r.estimatedTotalEgp ?? 0),
    0
  );
  const liveActiveRevenue = activeList.reduce(
    (sum, r) => sum + computeMinuteBill(r.startedAt, r.hourlyRateEgp, now),
    0
  );
  const totalTodayRevenue = completedRevenue + liveActiveRevenue;

  const totalAppHours = Math.max(
    1,
    Math.round(
      (completedList.reduce((sum, r) => sum + (r.actualDurationSec ?? 3600), 0) +
        activeList.reduce(
          (sum, r) => sum + (r.startedAt ? Math.max(0, (now - r.startedAt) / 1000) : 0),
          0
        )) /
        3600
    )
  );

  const handleCheckoutClick = (res: BookingRecord) => {
    const elapsedSec = res.startedAt
      ? Math.max(60, Math.floor((now - res.startedAt) / 1000))
      : 60;
    const finalEgp = computeMinuteBill(res.startedAt, res.hourlyRateEgp, now);
    const finalized: BookingRecord = {
      ...res,
      status: 'completed',
      endedAt: now,
      actualDurationSec: elapsedSec,
      finalEgp,
    };
    onEndAndCheckout(res.id, elapsedSec, finalEgp);
    setReceipt(finalized);
  };

  return (
    <div className="space-y-7 pb-14">
      {/* Cafe Reservations-Only Portal Header */}
      <section className="relative overflow-hidden rounded-3xl border border-[#A855F7]/35 bg-gradient-to-br from-[#131A33] via-[#151B3A] to-[#231445] p-5 sm:p-6 shadow-[0_12px_40px_-14px_rgba(168,85,247,0.35)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A855F7]/45 bg-[#A855F7]/20 px-3 py-1 text-xs font-extrabold text-purple-200">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] animate-pulse" />
              {t.cashierHeaderBadge}
            </span>
            <h1 className="mt-2.5 text-2xl sm:text-3xl font-black text-white">
              {lang === 'ar' ? pitchConfig.cafeNameAr : pitchConfig.cafeNameEn}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#00E5FF]" />
              {lang === 'ar'
                ? `${pitchConfig.subAreaAr}، ${district.ar}`
                : `${pitchConfig.subAreaEn}, ${district.en}`}
            </p>
          </div>

          <button
            id="btn-simulate-booking"
            type="button"
            onClick={onSimulateNewBooking}
            className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#A855F7] px-5 py-3.5 text-sm font-black text-white shadow-[0_0_26px_rgba(0,229,255,0.4)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shrink-0"
          >
            <BellRing className="h-4 w-4 animate-bounce" />
            <span>{t.simulateBookingBtn}</span>
          </button>
        </div>

        {/* Today's Yalla Cyber Revenue Summary */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl border border-[#00E5FF]/30 bg-[#0B0F1E]/75 p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>{t.todayAppRevenue}</span>
              <TrendingUp className="h-4 w-4 text-[#00E5FF]" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5 tabular-nums">
              <span className="text-2xl sm:text-3xl font-black text-[#00E5FF]">
                {totalTodayRevenue.toLocaleString()}
              </span>
              <span className="text-xs font-bold text-slate-300">{t.egp}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#A855F7]/30 bg-[#0B0F1E]/75 p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>{t.extraHoursLabel}</span>
              <Clock className="h-4 w-4 text-[#A855F7]" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5 tabular-nums">
              <span className="text-2xl sm:text-3xl font-black text-white">
                +{totalAppHours}
              </span>
              <span className="text-xs font-bold text-purple-300">
                {lang === 'ar' ? 'ساعة' : 'hrs'}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#0B0F1E]/75 p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>{t.appBookingsCount}</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 flex items-center justify-between tabular-nums">
              <span className="text-2xl sm:text-3xl font-black text-white">
                {reservations.length}
              </span>
              <div className="flex items-center gap-1.5 text-[11px] font-bold">
                <span className="rounded-lg bg-[#A855F7]/20 px-2 py-0.5 text-purple-200">
                  {incomingList.length} {lang === 'ar' ? 'قادم' : 'Incoming'}
                </span>
                <span className="rounded-lg bg-[#00E5FF]/15 px-2 py-0.5 text-[#00E5FF]">
                  {activeList.length} {lang === 'ar' ? 'شغال' : 'Active'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Incoming Reservations (حجوزات قادمة) */}
      <section className="space-y-3.5" aria-label="Incoming Reservations">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-[#A855F7]" />
            <span>{t.incomingSectionTitle}</span>
            <span className="rounded-full bg-[#A855F7]/20 border border-[#A855F7]/40 px-2.5 py-0.5 text-xs font-extrabold text-purple-200 tabular-nums">
              {incomingList.length}
            </span>
          </h2>
        </div>

        {incomingList.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-[#131A33]/50 p-6 text-center text-xs sm:text-sm text-slate-400">
            {t.noIncomingEmpty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {incomingList.map((res) => (
              <motion.div
                key={res.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                id={`incoming-card-${res.id}`}
                className="flex flex-col justify-between rounded-3xl border border-[#A855F7]/45 bg-[#131A33] p-4 sm:p-5 shadow-[0_8px_28px_-10px_rgba(168,85,247,0.3)]"
              >
                <div className="space-y-3">
                  {/* Customer Name, Phone & Code */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#A855F7]/20 border border-[#A855F7]/40 text-[#A855F7]">
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-base font-black text-white">
                          {lang === 'ar' ? res.gamerNameAr : res.gamerNameEn}
                        </div>
                        <div
                          className="flex items-center gap-1.5 text-xs font-bold text-[#00E5FF] tabular-nums"
                          dir="ltr"
                        >
                          <Phone className="h-3 w-3" />
                          <span>{res.gamerPhone}</span>
                        </div>
                      </div>
                    </div>

                    <span className="rounded-xl bg-[#0B0F1E] border border-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-400">
                      PIN ••••
                    </span>
                  </div>

                  {/* Room, Time, Players, Duration */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-2xl bg-[#0B0F1E]/75 border border-white/8 p-2.5">
                      <span className="text-[10px] text-slate-400 block">
                        {res.consoleLabel}
                      </span>
                      <span className="font-extrabold text-white flex items-center gap-1 mt-0.5">
                        {res.roomType === 'vip' ? (
                          <Crown className="h-3.5 w-3.5 text-[#A855F7] shrink-0" />
                        ) : (
                          <Gamepad2 className="h-3.5 w-3.5 text-[#00E5FF] shrink-0" />
                        )}
                        <span className="truncate">
                          {lang === 'ar' ? res.roomLabelAr : res.roomLabelEn}
                        </span>
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#0B0F1E]/75 border border-white/8 p-2.5">
                      <span className="text-[10px] text-slate-400 block">
                        {t.reservationTime}
                      </span>
                      <span className="font-extrabold text-[#00E5FF] flex items-center gap-1 mt-0.5">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">
                          {lang === 'ar'
                            ? res.bookingDateLabelAr
                            : res.bookingDateLabelEn}{' '}
                          • {res.timeSlot}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B0F1E]/80 px-3 py-1 text-xs font-bold text-slate-200">
                      <Users className="h-3.5 w-3.5 text-[#00E5FF]" />
                      {t.controllerTierTag(res.playMode)}
                    </span>

                    {res.duration === 'open' ? (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#A855F7]/60 bg-[#A855F7]/20 px-3 py-1 text-xs font-black text-purple-200 shadow-[0_0_14px_rgba(168,85,247,0.4)]">
                        <InfinityIcon className="h-3.5 w-3.5 text-[#00E5FF]" />
                        {t.openTimeLabel} • {res.hourlyRateEgp} {t.egpPerHr}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3 py-1 text-xs font-extrabold text-[#00E5FF] tabular-nums">
                        {t.durationLabel(res.duration)} • {res.estimatedTotalEgp} {t.egp}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  id={`btn-checkin-${res.id}`}
                  type="button"
                  onClick={() => openPinModal(res)}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] py-3 text-xs sm:text-sm font-black text-[#0B0F1E] shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <KeyRound className="h-4 w-4" />
                  <span>{t.checkInStartBtn}</span>
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 2: Active App Sessions (جلسات شغالة دلوقتي) */}
      <section className="space-y-3.5" aria-label="Active App Sessions">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#00E5FF]" />
            <span>{t.activeSectionTitle}</span>
            <span className="rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/40 px-2.5 py-0.5 text-xs font-extrabold text-[#00E5FF] tabular-nums">
              {activeList.length}
            </span>
          </h2>
        </div>

        {activeList.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-[#131A33]/50 p-6 text-center text-xs sm:text-sm text-slate-400">
            {t.noActiveEmpty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeList.map((res) => {
              const elapsedSec = res.startedAt
                ? Math.max(0, Math.floor((now - res.startedAt) / 1000))
                : 0;
              const liveBill = computeMinuteBill(res.startedAt, res.hourlyRateEgp, now);

              return (
                <motion.div
                  key={res.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  id={`active-card-${res.id}`}
                  className="flex flex-col justify-between rounded-3xl border border-rose-500/45 bg-[#131A33] p-4 sm:p-5 shadow-[0_8px_30px_-10px_rgba(244,63,94,0.35)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400 animate-pulse" />
                          <span className="text-base font-black text-white">
                            {lang === 'ar' ? res.roomLabelAr : res.roomLabelEn}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                          <span className="font-bold">
                            {lang === 'ar' ? res.gamerNameAr : res.gamerNameEn}
                          </span>
                          <span className="text-slate-400 tabular-nums" dir="ltr">
                            • {res.gamerPhone}
                          </span>
                        </div>
                      </div>

                      {res.duration === 'open' ? (
                        <span className="inline-flex items-center gap-1 rounded-xl border border-[#A855F7]/60 bg-[#A855F7]/20 px-2.5 py-1 text-[11px] font-black text-purple-200">
                          <InfinityIcon className="h-3 w-3 text-[#00E5FF]" />
                          {t.openTimeLabel}
                        </span>
                      ) : (
                        <span className="rounded-xl bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                          {t.durationLabel(res.duration)}
                        </span>
                      )}
                    </div>

                    {/* Live Count-up Timer & Minute-by-Minute Running EGP Bill */}
                    <div className="rounded-2xl border border-rose-500/30 bg-[#0B0F1E]/85 p-4">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>{t.elapsedTime}</span>
                        <span>
                          {t.controllerTierTag(res.playMode)} • {res.hourlyRateEgp}{' '}
                          {t.egpPerHr}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-baseline justify-between tabular-nums">
                        <span className="text-3xl font-black tracking-wider text-rose-300">
                          {formatTimer(elapsedSec)}
                        </span>
                        <div className="text-end">
                          <span className="block text-[10px] text-slate-400">
                            {t.runningBill}
                          </span>
                          <span className="text-2xl font-black text-[#00E5FF]">
                            {liveBill} <span className="text-xs">{t.egp}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    id={`btn-checkout-${res.id}`}
                    type="button"
                    onClick={() => handleCheckoutClick(res)}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-500/20 border border-rose-500/55 py-3 text-xs sm:text-sm font-black text-rose-200 hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                  >
                    <Square className="h-4 w-4 fill-current" />
                    <span>{t.endCheckoutBtn}</span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* SECTION 3: Completed Sessions Log (سجل الحجوزات المنتهية) */}
      <section className="space-y-3.5" aria-label="Completed Sessions Log">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <History className="h-5 w-5 text-emerald-400" />
            <span>{t.completedSectionTitle}</span>
            <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 text-xs font-extrabold text-emerald-300 tabular-nums">
              {completedList.length}
            </span>
          </h2>
        </div>

        {completedList.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-[#131A33]/50 p-6 text-center text-xs text-slate-400">
            {t.noCompletedEmpty}
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#131A33]">
            <div className="divide-y divide-white/8">
              {completedList.map((res) => (
                <div
                  key={res.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-black text-white">
                        {lang === 'ar' ? res.gamerNameAr : res.gamerNameEn}
                      </span>
                      <span className="text-xs font-semibold text-slate-400 tabular-nums" dir="ltr">
                        {res.gamerPhone}
                      </span>
                      <span className="rounded-md bg-white/8 px-2 py-0.5 text-[10px] font-bold text-slate-300 tabular-nums">
                        {res.code}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                      <span className="font-bold text-[#00E5FF]">
                        {lang === 'ar' ? res.roomLabelAr : res.roomLabelEn}
                      </span>
                      <span>•</span>
                      <span>{t.controllerTierTag(res.playMode)}</span>
                      {res.duration === 'open' && (
                        <>
                          <span>•</span>
                          <span className="text-purple-300 font-bold">{t.openTimeLabel}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-white/8 pt-2 sm:pt-0 tabular-nums">
                    <div className="text-start sm:text-end">
                      <span className="block text-[10px] text-slate-400">
                        {t.actualTimePlayed}
                      </span>
                      <span className="text-xs font-extrabold text-slate-200">
                        {formatHumanDuration(res.actualDurationSec ?? 3600, lang)}
                      </span>
                    </div>
                    <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-end">
                      <span className="block text-[10px] text-emerald-200/80">
                        {t.finalAmount}
                      </span>
                      <span className="text-sm font-black text-emerald-300">
                        {res.finalEgp ?? res.estimatedTotalEgp ?? 0} {t.egp}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Checkout Receipt Modal */}
      <AnimatePresence>
        {receipt && (
          <div
            className="fixed inset-0 z-50 flex h-full items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-hidden touch-none safe-top"
            onClick={() => setReceipt(null)}
          >
            <motion.div
              id="checkout-receipt-modal"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[90dvh] flex flex-col overflow-hidden overscroll-contain rounded-3xl border border-emerald-400/45 bg-[#131A33] shadow-[0_20px_60px_-10px_rgba(16,185,129,0.4)]"
            >
              <div className="shrink-0 flex items-start justify-between border-b border-white/10 bg-gradient-to-r from-emerald-500/20 to-[#00E5FF]/10 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/25 text-emerald-300">
                    <Receipt className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white">{t.receiptModalTitle}</h3>
                    <p className="text-xs text-slate-300 mt-0.5">{t.receiptModalSub}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y scroll-touch p-5 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#0B0F1E]/85 p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{t.bookingCodeLabel}</span>
                    <span className="font-black text-[#00E5FF] tabular-nums">{receipt.code}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{lang === 'ar' ? 'اللاعب' : 'Gamer'}</span>
                    <span className="font-extrabold text-white">
                      {lang === 'ar' ? receipt.gamerNameAr : receipt.gamerNameEn} ({receipt.gamerPhone})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{lang === 'ar' ? 'الأوضة' : 'Room'}</span>
                    <span className="font-extrabold text-white">
                      {lang === 'ar' ? receipt.roomLabelAr : receipt.roomLabelEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{t.controllerCountLabel}</span>
                    <span className="font-bold text-slate-200">
                      {t.controllerTierTag(receipt.playMode)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{t.actualTimePlayed}</span>
                    <span className="font-black text-white tabular-nums">
                      {formatTimer(receipt.actualDurationSec ?? 60)} (
                      {formatHumanDuration(receipt.actualDurationSec ?? 60, lang)})
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-sm font-black text-white">{t.finalAmount}</span>
                    <span className="text-2xl font-black text-emerald-300 tabular-nums">
                      {receipt.finalEgp} {t.egp}
                    </span>
                  </div>
                </div>

                <button
                  id="btn-close-receipt"
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="w-full rounded-2xl bg-gradient-to-r from-emerald-400 to-[#00E5FF] py-3 text-sm font-black text-[#0B0F1E] cursor-pointer"
                >
                  {t.receiptCloseBtn}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Anti-Abuse 4-Digit PIN Verification Modal */}
      <AnimatePresence>
        {pinTarget && (
          <div
            className="fixed inset-0 z-50 flex h-full items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-hidden safe-top"
            onClick={closePinModal}
          >
            <motion.div
              id="pin-verification-modal"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm max-h-[90dvh] flex flex-col overflow-hidden overscroll-contain rounded-3xl border border-[#00E5FF]/45 bg-[#131A33] shadow-[0_20px_60px_-10px_rgba(0,229,255,0.35)] pointer-events-auto"
            >
              <div className="shrink-0 flex items-start justify-between border-b border-white/10 bg-gradient-to-r from-[#00E5FF]/15 to-[#A855F7]/15 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#00E5FF]/20 text-[#00E5FF]">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white">{t.pinModalTitle}</h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {lang === 'ar' ? pinTarget.gamerNameAr : pinTarget.gamerNameEn} •{' '}
                      {lang === 'ar' ? pinTarget.roomLabelAr : pinTarget.roomLabelEn}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closePinModal}
                  aria-label="Close"
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain p-5 space-y-4">
                <p className="text-center text-xs sm:text-sm font-bold text-slate-200">
                  {t.pinModalSub}
                </p>

                {/* 4 Numeric Input Boxes with Shake on Error */}
                <motion.div
                  key={shakeKey}
                  animate={
                    pinError
                      ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                      : { x: 0 }
                  }
                  transition={{ duration: 0.36 }}
                  className="flex items-center justify-center gap-2.5"
                  dir="ltr"
                >
                  {pinDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`pin-input-${idx}`}
                      ref={(el) => {
                        pinInputRefs.current[idx] = el;
                      }}
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      autoComplete="one-time-code"
                      maxLength={1}
                      value={digit}
                      onFocus={(e) => e.currentTarget.select()}
                      onChange={(e) => handlePinDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handlePinKeyDown(idx, e)}
                      onPaste={handlePinPaste}
                      aria-label={`PIN digit ${idx + 1}`}
                      className={`h-14 w-12 sm:h-16 sm:w-14 rounded-2xl border-2 bg-[#0B0F1E] text-center font-mono text-2xl sm:text-3xl font-black focus:outline-none transition-all cursor-text ${
                        pinError
                          ? 'border-rose-500 text-rose-300 shadow-[0_0_16px_rgba(244,63,94,0.4)]'
                          : digit
                            ? 'border-[#00E5FF] text-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.3)]'
                            : 'border-white/15 text-white focus:border-[#00E5FF]'
                      }`}
                    />
                  ))}
                </motion.div>

                {pinError && (
                  <div
                    id="pin-error-msg"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-extrabold text-rose-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{t.pinError}</span>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={closePinModal}
                    className="rounded-2xl border border-white/15 bg-[#0B0F1E] py-3 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
                  >
                    {t.pinCancelBtn}
                  </button>
                  <button
                    id="btn-verify-pin"
                    type="button"
                    disabled={pinDigits.some((d) => !d)}
                    onClick={() => verifyPinCode(pinDigits)}
                    className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] py-3 text-xs sm:text-sm font-black text-[#0B0F1E] shadow-[0_0_20px_rgba(0,229,255,0.35)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>{t.pinVerifyBtn}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
