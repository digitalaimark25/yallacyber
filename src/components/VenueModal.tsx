import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  CigaretteOff,
  Clock,
  Coffee,
  Flame,
  Gamepad2,
  Infinity as InfinityIcon,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  User,
  VolumeX,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { DISTRICT_MAP } from '../data/locations';
import { AMENITY_LABELS, getCopy } from '../data/translations';
import type {
  AmenityId,
  BookingDuration,
  BookingRecord,
  ControllerCount,
  GamerProfile,
  Language,
  PlayMode,
  Venue,
} from '../types';
import { QUICK_TIME_SLOTS, type DateOption } from '../utils/dates';
import { DateStrip } from './DateStrip';
import { VenueImage } from './VenueImage';

interface VenueModalProps {
  venue: Venue | null;
  lang: Language;
  gamer: GamerProfile;
  days: DateOption[];
  selectedDateIso: string;
  onSelectDate: (iso: string) => void;
  initialTimeSlotIdx?: number;
  onClose: () => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  onJumpToCashier: () => void;
}

const AMENITY_ICONS: Record<AmenityId, typeof Snowflake> = {
  ac: Snowflake,
  soundproof: VolumeX,
  snacks: Coffee,
  shisha: Flame,
  nonsmoking: CigaretteOff,
};

export function VenueModal({
  venue,
  lang,
  gamer,
  days,
  selectedDateIso,
  onSelectDate,
  initialTimeSlotIdx = 0,
  onClose,
  onConfirmBooking,
  onJumpToCashier,
}: VenueModalProps) {
  const t = getCopy(lang);
  const [step, setStep] = useState<'book' | 'confirmed'>('book');
  const [playMode, setPlayMode] = useState<PlayMode>('single');
  const [timeSlotIdx, setTimeSlotIdx] = useState<number>(initialTimeSlotIdx);
  const [duration, setDuration] = useState<BookingDuration>(2);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  if (!venue) return null;

  const district = DISTRICT_MAP[venue.districtId];
  // Single Private Room pricing per venue (no room selection step)
  const privateRoom = venue.rooms[0];
  const selectedDay = days.find((d) => d.iso === selectedDateIso) ?? days[0];

  const controllerCount: ControllerCount = playMode === 'single' ? 2 : 4;
  const hourlyRate =
    playMode === 'single' ? privateRoom.singlePriceEgp : privateRoom.multiPriceEgp;
  const isOpenTime = duration === 'open';
  const estimatedTotalEgp = isOpenTime ? null : hourlyRate * duration;

  const handleConfirm = () => {
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const code = `YC-${pin}`;
    const chosenSlot = QUICK_TIME_SLOTS[timeSlotIdx] ?? QUICK_TIME_SLOTS[0];
    const record: BookingRecord = {
      id: `bk-${Date.now()}`,
      code,
      pin,
      venueId: venue.id,
      venueNameEn: venue.nameEn,
      venueNameAr: venue.nameAr,
      roomId: privateRoom.id,
      roomType: 'vip',
      roomLabelEn: `Private Room • ${privateRoom.console}`,
      roomLabelAr: `غرفة خاصة • ${privateRoom.console}`,
      consoleLabel: privateRoom.console,
      controllerCount,
      playMode,
      bookingDateIso: selectedDay.iso,
      bookingDateLabelEn: selectedDay.fullLabelEn,
      bookingDateLabelAr: selectedDay.fullLabelAr,
      timeSlot: lang === 'ar' ? chosenSlot.ar : chosenSlot.en,
      duration,
      hourlyRateEgp: hourlyRate,
      estimatedTotalEgp,
      gamerNameEn: gamer.nameEn,
      gamerNameAr: gamer.nameAr,
      gamerPhone: gamer.phone,
      status: 'incoming',
      createdAt: Date.now(),
    };
    setConfirmedBooking(record);
    setStep('confirmed');
    onConfirmBooking(record);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex h-full items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4 overflow-hidden touch-none safe-top"
        onClick={onClose}
      >
        <motion.div
          id="venue-detail-modal"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden overscroll-contain rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#0B0F1E] shadow-2xl"
        >
          {/* Modal Top Banner with Venue Photo */}
          <div className="relative h-36 sm:h-40 shrink-0 overflow-hidden border-b border-white/10">
            <VenueImage
              src={venue.imageUrl}
              alt={lang === 'ar' ? venue.nameAr : venue.nameEn}
              accentGradient={venue.accentGradient}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1E] via-[#0B0F1E]/65 to-black/35" />

            <button
              id="btn-close-venue-modal"
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3.5 end-3.5 rounded-xl border border-white/20 bg-[#0B0F1E]/75 backdrop-blur-md p-2 text-slate-200 hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="absolute bottom-3.5 inset-x-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/80 border border-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#00E5FF]">
                  <MapPin className="h-3 w-3" />
                  {lang === 'ar'
                    ? `${venue.subAreaAr}، ${district.ar}`
                    : `${venue.subAreaEn}, ${district.en}`}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/80 border border-white/15 px-2 py-0.5 text-[11px] font-bold text-amber-300 tabular-nums">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {venue.rating.toFixed(1)}
                </span>
                {/* Info-only Private Room badge (NOT a selector) */}
                <span className="inline-flex items-center gap-1 rounded-full bg-[#A855F7]/25 border border-[#A855F7]/50 px-2.5 py-0.5 text-[11px] font-extrabold text-purple-200">
                  <Lock className="h-3 w-3 text-[#A855F7]" />
                  {t.privateRoomBadge} • {privateRoom.console}
                </span>
              </div>
              <h2 className="mt-1.5 text-lg sm:text-2xl font-black text-white leading-snug">
                {lang === 'ar' ? venue.nameAr : venue.nameEn}
              </h2>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y scroll-touch p-5 space-y-5">
            {step === 'book' ? (
              <>
                {/* 1. Date & Start Time */}
                <section className="space-y-3">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#00E5FF]" />
                    {t.pickDateLabel}
                  </label>
                  <DateStrip
                    lang={lang}
                    days={days}
                    selectedDateIso={selectedDay.iso}
                    onSelectDate={onSelectDate}
                  />

                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 pt-1">
                    <Clock className="h-4 w-4 text-[#00E5FF]" />
                    {t.pickTimeSlot}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {QUICK_TIME_SLOTS.map((slot, idx) => (
                      <button
                        key={slot.en}
                        id={`timeslot-${idx}`}
                        type="button"
                        onClick={() => setTimeSlotIdx(idx)}
                        className={`rounded-xl border py-2.5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer tabular-nums ${
                          timeSlotIdx === idx
                            ? 'border-[#00E5FF] bg-[#00E5FF] text-[#0B0F1E] shadow-[0_0_16px_rgba(0,229,255,0.35)]'
                            : 'border-white/10 bg-[#131A33] text-slate-200 hover:border-white/25'
                        }`}
                      >
                        {lang === 'ar' ? slot.ar : slot.en}
                      </button>
                    ))}
                  </div>
                </section>

                {/* 2. Controllers (Single = 2 Controllers vs Multi = 4 Controllers) */}
                <section className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Gamepad2 className="h-4 w-4 text-[#00E5FF]" />
                    {t.controllerCountLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['single', 'multi'] as const).map((tier) => {
                      const selected = playMode === tier;
                      const rateVal =
                        tier === 'single'
                          ? privateRoom.singlePriceEgp
                          : privateRoom.multiPriceEgp;
                      const label =
                        tier === 'single'
                          ? t.singleControllersTitle
                          : t.multiControllersTitle;
                      return (
                        <button
                          key={tier}
                          id={`controllers-${tier}`}
                          type="button"
                          onClick={() => setPlayMode(tier)}
                          className={`rounded-2xl border p-3.5 text-center transition-all cursor-pointer ${
                            selected
                              ? tier === 'multi'
                                ? 'border-[#A855F7] bg-[#A855F7]/20 text-white shadow-[0_0_18px_rgba(168,85,247,0.32)]'
                                : 'border-[#00E5FF] bg-[#00E5FF]/15 text-white shadow-[0_0_18px_rgba(0,229,255,0.28)]'
                              : 'border-white/10 bg-[#131A33] text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <div className="text-xs sm:text-sm font-black">{label}</div>
                          <div className="mt-1 text-xs font-bold text-[#00E5FF] tabular-nums">
                            {rateVal} {t.egpPerHr}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 3. Duration (1h, 2h, 3h, Open Time ∞) */}
                <section className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    {t.pickDuration}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {([1, 2, 3, 'open'] as const).map((opt) => {
                      const isSelected = duration === opt;
                      const isOpen = opt === 'open';
                      return (
                        <button
                          key={String(opt)}
                          id={`duration-${opt}`}
                          type="button"
                          onClick={() => setDuration(opt)}
                          className={`rounded-2xl border p-3 text-center transition-all cursor-pointer ${
                            isSelected
                              ? isOpen
                                ? 'border-[#A855F7] bg-gradient-to-br from-[#A855F7]/25 to-[#00E5FF]/15 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                                : 'border-[#A855F7] bg-[#A855F7]/20 text-white shadow-[0_0_18px_rgba(168,85,247,0.35)]'
                              : 'border-white/10 bg-[#131A33] text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <div className="text-sm font-black flex items-center justify-center gap-1">
                            {isOpen && <InfinityIcon className="h-4 w-4 text-[#00E5FF]" />}
                            <span>{t.durationLabel(opt)}</span>
                          </div>
                          <div className="mt-1 text-[11px] font-bold text-[#00E5FF] tabular-nums">
                            {isOpen
                              ? `${hourlyRate} ${t.egpPerHr}`
                              : `${hourlyRate * opt} ${t.egp}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {isOpenTime && (
                    <div className="flex items-center gap-2 rounded-2xl border border-[#A855F7]/40 bg-[#A855F7]/12 px-3.5 py-2.5 text-xs font-bold text-purple-200">
                      <InfinityIcon className="h-4 w-4 text-[#00E5FF] shrink-0" />
                      <span>{t.openTimeBillingNote}</span>
                    </div>
                  )}
                </section>

                {/* Venue Specs, Games & Amenities (Compact Info) */}
                <section className="rounded-2xl border border-white/10 bg-[#131A33]/75 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-[#00E5FF]" />
                      {venue.screenHighlight}
                    </span>
                    <span className="text-slate-400">
                      {lang === 'ar' ? venue.openHoursAr : venue.openHoursEn}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {venue.games.map((game) => (
                      <span
                        key={game}
                        className="rounded-lg border border-white/10 bg-[#0B0F1E]/75 px-2.5 py-1 text-[11px] font-bold text-slate-200"
                      >
                        {game}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {venue.amenities.map((a) => {
                      const Icon = AMENITY_ICONS[a];
                      return (
                        <span
                          key={a}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#00E5FF]" />
                          {lang === 'ar' ? AMENITY_LABELS[a].ar : AMENITY_LABELS[a].en}
                        </span>
                      );
                    })}
                  </div>
                </section>

                {/* Auto-Attached Gamer Account */}
                <div className="rounded-2xl border border-[#00E5FF]/25 bg-[#131A33]/90 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4 text-[#00E5FF]" />
                    {lang === 'ar' ? gamer.nameAr : gamer.nameEn}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 text-[#00E5FF] tabular-nums"
                    dir="ltr"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {gamer.phone}
                  </span>
                </div>
              </>
            ) : (
              confirmedBooking && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center space-y-4 py-2"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-black text-white">{t.bookingConfirmedTitle}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-md">
                      {t.bookingConfirmedSub}
                    </p>
                  </div>

                  {/* Digital Booking Pass with 4-Digit PIN & Selected Date */}
                  <div className="w-full rounded-3xl border border-[#00E5FF]/40 bg-gradient-to-br from-[#131A33] via-[#131A33] to-[#1D1640] p-5 shadow-[0_0_32px_rgba(0,229,255,0.2)] space-y-4">
                    <div className="flex flex-col items-center space-y-2.5 border-b border-white/10 pb-4">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#00E5FF]">
                        {t.bookingCodeLabel}
                      </span>
                      <div
                        id="booking-pass-pin"
                        className="flex items-center justify-center gap-2.5 sm:gap-3"
                        dir="ltr"
                      >
                        {confirmedBooking.pin.split('').map((digit, i) => (
                          <div
                            key={i}
                            className="flex h-14 w-12 sm:h-16 sm:w-14 items-center justify-center rounded-2xl border-2 border-[#00E5FF]/70 bg-[#0B0F1E] font-mono text-2xl sm:text-3xl font-black text-[#00E5FF] shadow-[0_0_22px_rgba(0,229,255,0.38)]"
                          >
                            {digit}
                          </div>
                        ))}
                      </div>
                      {confirmedBooking.duration === 'open' && (
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[#A855F7]/60 bg-[#A855F7]/25 px-2.5 py-0.5 text-[11px] font-black text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                          <InfinityIcon className="h-3 w-3 text-[#00E5FF]" />
                          {t.openTimeLabel}
                        </span>
                      )}
                    </div>

                    <div className="text-start space-y-2.5 w-full">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-base font-black text-white">
                          {lang === 'ar'
                            ? confirmedBooking.venueNameAr
                            : confirmedBooking.venueNameEn}
                        </div>
                        <span className="rounded-lg bg-white/8 px-2 py-0.5 text-[11px] font-bold text-slate-300 tabular-nums">
                          {confirmedBooking.code}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl bg-[#0B0F1E]/75 p-2.5 border border-white/8">
                          <span className="block text-[10px] text-slate-400">
                            {t.privateRoomBadge}
                          </span>
                          <span className="font-bold text-white block">
                            {lang === 'ar'
                              ? confirmedBooking.roomLabelAr
                              : confirmedBooking.roomLabelEn}
                          </span>
                          <span className="text-[11px] text-[#00E5FF] font-bold">
                            {t.controllerTierTag(confirmedBooking.playMode)}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#0B0F1E]/75 p-2.5 border border-white/8">
                          <span className="block text-[10px] text-slate-400">
                            {t.step2Title}
                          </span>
                          <span className="font-bold text-white block">
                            {lang === 'ar'
                              ? confirmedBooking.bookingDateLabelAr
                              : confirmedBooking.bookingDateLabelEn}
                          </span>
                          <span className="text-[11px] text-purple-300 font-bold">
                            {confirmedBooking.timeSlot} •{' '}
                            {t.durationLabel(confirmedBooking.duration)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2 text-xs sm:text-sm font-extrabold">
                        <span className="text-slate-200">
                          {lang === 'ar'
                            ? confirmedBooking.gamerNameAr
                            : confirmedBooking.gamerNameEn}{' '}
                          <span className="text-slate-400 font-semibold" dir="ltr">
                            • {confirmedBooking.gamerPhone}
                          </span>
                        </span>
                        <span className="text-[#00E5FF] tabular-nums">
                          {confirmedBooking.duration === 'open'
                            ? `${confirmedBooking.hourlyRateEgp} ${t.egpPerHr}`
                            : `${confirmedBooking.estimatedTotalEgp} ${t.egp}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/40 bg-[#A855F7]/15 px-4 py-1.5 text-xs font-bold text-purple-200">
                    <Sparkles className="h-3.5 w-3.5 text-[#A855F7]" />
                    <span>{t.bookingSyncedNote}</span>
                  </div>
                </motion.div>
              )
            )}
          </div>

          {/* Sticky Footer Actions */}
          <div className="shrink-0 border-t border-white/10 bg-[#131A33]/95 px-5 pt-3.5 pb-4">
            {step === 'book' ? (
              <div className="flex items-center justify-between gap-3">
                <div className="tabular-nums">
                  <span className="block text-[11px] text-slate-400">
                    {isOpenTime ? t.hourlyRateLabel : t.totalPrice}
                  </span>
                  <span className="text-lg font-black text-[#00E5FF]">
                    {isOpenTime
                      ? `${hourlyRate} ${t.egpPerHr}`
                      : `${estimatedTotalEgp} ${t.egp}`}
                  </span>
                </div>
                <button
                  id="btn-confirm-booking"
                  type="button"
                  onClick={handleConfirm}
                  className="rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#A855F7] px-6 py-3 text-sm font-black text-white shadow-[0_0_24px_rgba(0,229,255,0.35)] hover:brightness-110 transition-all cursor-pointer"
                >
                  {t.confirmBookingBtn}
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5">
                <button
                  id="btn-jump-cashier"
                  type="button"
                  onClick={() => {
                    onClose();
                    onJumpToCashier();
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-[#A855F7]/60 bg-[#A855F7]/20 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-purple-200 hover:bg-[#A855F7]/30 cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  {t.viewInCashier}
                </button>
                <button
                  id="btn-booking-done"
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto rounded-2xl bg-[#00E5FF] px-6 py-2.5 text-xs sm:text-sm font-black text-[#0B0F1E] cursor-pointer"
                >
                  {t.doneBtn}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
