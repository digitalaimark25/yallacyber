import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  CheckCircle2,
  CigaretteOff,
  Clock,
  Coffee,
  Crown,
  Flame,
  Gamepad2,
  Infinity as InfinityIcon,
  MapPin,
  Monitor,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  User,
  VolumeX,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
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
  RoomOption,
  Venue,
} from '../types';

interface VenueModalProps {
  venue: Venue | null;
  lang: Language;
  gamer: GamerProfile;
  onClose: () => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  onJumpToCashier: () => void;
}

const TIME_SLOTS_AR = ['دلوقتي', '7:00 م', '8:00 م', '9:00 م', '10:00 م', '11:00 م'];
const TIME_SLOTS_EN = ['Now', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'];

const AMENITY_ICONS: Record<AmenityId, typeof Snowflake> = {
  ac: Snowflake,
  soundproof: VolumeX,
  snacks: Coffee,
  shisha: Flame,
  nonsmoking: CigaretteOff,
};

function BookingQrSvg({ seed }: { seed: string }) {
  const cells = useMemo(() => {
    const size = 15;
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    }
    const grid: boolean[][] = [];
    for (let r = 0; r < size; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < size; c++) {
        const inTopLeft = r < 5 && c < 5;
        const inTopRight = r < 5 && c >= size - 5;
        const inBottomLeft = r >= size - 5 && c < 5;
        if (inTopLeft || inTopRight || inBottomLeft) {
          const lr = inBottomLeft ? r - (size - 5) : r;
          const lc = inTopRight ? c - (size - 5) : c;
          const isBorder = lr === 0 || lr === 4 || lc === 0 || lc === 4;
          const isCenter = lr === 2 && lc === 2;
          row.push(isBorder || isCenter);
        } else {
          const bit = ((hash ^ (r * 73 + c * 131 + r * c * 17)) >>> ((r + c) % 16)) & 1;
          row.push(bit === 1);
        }
      }
      grid.push(row);
    }
    return grid;
  }, [seed]);

  return (
    <svg
      viewBox="0 0 15 15"
      className="h-28 w-28 rounded-xl bg-white p-2 shadow-lg shrink-0"
      aria-label={`QR code for ${seed}`}
    >
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0B0F1E" rx={0.12} />
          ) : null
        )
      )}
    </svg>
  );
}

export function VenueModal({
  venue,
  lang,
  gamer,
  onClose,
  onConfirmBooking,
  onJumpToCashier,
}: VenueModalProps) {
  const t = getCopy(lang);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [playMode, setPlayMode] = useState<PlayMode>('single');
  const [timeSlotIdx, setTimeSlotIdx] = useState<number>(0);
  const [duration, setDuration] = useState<BookingDuration>(2);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  if (!venue) return null;

  const district = DISTRICT_MAP[venue.districtId];
  const activeRoom: RoomOption =
    venue.rooms.find((r) => r.id === selectedRoomId) ?? venue.rooms[0];

  const controllerCount: ControllerCount = playMode === 'single' ? 2 : 4;
  const hourlyRate =
    playMode === 'single' ? activeRoom.singlePriceEgp : activeRoom.multiPriceEgp;
  const isOpenTime = duration === 'open';
  const estimatedTotalEgp = isOpenTime ? null : hourlyRate * duration;
  const slots = lang === 'ar' ? TIME_SLOTS_AR : TIME_SLOTS_EN;

  const handleConfirm = () => {
    const code = `YC-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: BookingRecord = {
      id: `bk-${Date.now()}`,
      code,
      venueId: venue.id,
      venueNameEn: venue.nameEn,
      venueNameAr: venue.nameAr,
      roomId: activeRoom.id,
      roomType: activeRoom.type,
      roomLabelEn: activeRoom.nameEn,
      roomLabelAr: activeRoom.nameAr,
      consoleLabel: activeRoom.console,
      controllerCount,
      playMode,
      timeSlot: slots[timeSlotIdx],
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
    setStep(3);
    onConfirmBooking(record);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-40 flex h-[100dvh] items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4 safe-top"
        onClick={onClose}
      >
        <motion.div
          id="venue-detail-modal"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[calc(100dvh-env(safe-area-inset-top,0px)-0.75rem)] sm:max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#0B0F1E] shadow-2xl"
        >
          {/* Modal Top Banner */}
          <div
            className={`relative bg-gradient-to-br ${venue.accentGradient} px-5 py-4 border-b border-white/10 shrink-0`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/75 border border-white/10 px-2.5 py-0.5 text-[11px] font-bold text-[#00E5FF]">
                    <MapPin className="h-3 w-3" />
                    {lang === 'ar'
                      ? `${venue.subAreaAr}، ${district.ar}`
                      : `${venue.subAreaEn}, ${district.en}`}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0F1E]/75 border border-white/10 px-2 py-0.5 text-[11px] font-bold text-amber-300 tabular-nums">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {venue.rating.toFixed(1)} ({venue.reviewCount})
                  </span>
                </div>
                <h2 className="mt-1.5 text-xl sm:text-2xl font-black text-white">
                  {lang === 'ar' ? venue.nameAr : venue.nameEn}
                </h2>
                <p className="text-xs text-slate-300">
                  {lang === 'ar' ? venue.addressAr : venue.addressEn} •{' '}
                  {lang === 'ar' ? venue.openHoursAr : venue.openHoursEn}
                </p>
              </div>

              <button
                id="btn-close-venue-modal"
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-xl border border-white/15 bg-[#0B0F1E]/70 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 3-Step Booking Progress Bar */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { n: 1 as const, label: t.step1Title },
                { n: 2 as const, label: t.step2Title },
                { n: 3 as const, label: t.step3Title },
              ].map((s) => (
                <div
                  key={s.n}
                  className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-extrabold border transition-all ${
                    step === s.n
                      ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                      : step > s.n
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-white/10 bg-[#0B0F1E]/55 text-slate-400'
                  }`}
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px]">
                    {s.n}
                  </span>
                  <span className="truncate">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {step === 1 && (
              <>
                {/* Hardware & Screen Specs */}
                <section className="rounded-2xl border border-white/10 bg-[#131A33] p-4 space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#00E5FF] flex items-center gap-1.5">
                    <Monitor className="h-4 w-4" />
                    {t.hardwareSpecs}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl bg-[#0B0F1E]/70 p-3 border border-white/8">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <Gamepad2 className="h-3.5 w-3.5 text-[#00E5FF]" />
                        {venue.consoles.join(' • ')}
                      </div>
                      <p className="mt-1 text-slate-400">{venue.screenHighlight}</p>
                    </div>
                    <div className="rounded-xl bg-[#0B0F1E]/70 p-3 border border-white/8">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#A855F7]" />
                        DualSense
                      </div>
                      <p className="mt-1 text-slate-400">
                        {lang === 'ar' ? venue.dualSenseNoteAr : venue.dualSenseNoteEn}
                      </p>
                    </div>
                  </div>
                </section>

                {/* Room Types & Pricing Selection */}
                <section className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Crown className="h-4 w-4 text-[#A855F7]" />
                    {t.roomPricing}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {venue.rooms.map((room) => {
                      const isSelected = activeRoom.id === room.id;
                      const isVip = room.type === 'vip';
                      return (
                        <button
                          key={room.id}
                          id={`select-room-${room.id}`}
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`text-start rounded-2xl border p-4 transition-all cursor-pointer ${
                            isSelected
                              ? isVip
                                ? 'border-[#A855F7] bg-[#A855F7]/15 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                                : 'border-[#00E5FF] bg-[#00E5FF]/12 shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                              : 'border-white/10 bg-[#131A33] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
                                isVip
                                  ? 'bg-[#A855F7]/25 text-purple-200'
                                  : 'bg-[#00E5FF]/15 text-[#00E5FF]'
                              }`}
                            >
                              {isVip ? (
                                <Crown className="h-3 w-3" />
                              ) : (
                                <Gamepad2 className="h-3 w-3" />
                              )}
                              {room.console}
                            </span>
                            <span className="text-[11px] font-bold text-slate-400">
                              {room.screenSpec}
                            </span>
                          </div>
                          <div className="mt-2 text-sm font-extrabold text-white">
                            {lang === 'ar' ? room.nameAr : room.nameEn}
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2 text-xs tabular-nums">
                            <div className="rounded-xl bg-[#0B0F1E]/75 px-2.5 py-1.5 border border-white/8">
                              <span className="block text-[10px] text-slate-400">
                                {t.singleControllersTitle}
                              </span>
                              <span className="font-black text-white">
                                {room.singlePriceEgp}{' '}
                                <span className="text-[10px] text-[#00E5FF]">{t.egpPerHr}</span>
                              </span>
                            </div>
                            <div className="rounded-xl bg-[#0B0F1E]/75 px-2.5 py-1.5 border border-white/8">
                              <span className="block text-[10px] text-slate-400">
                                {t.multiControllersTitle}
                              </span>
                              <span className="font-black text-white">
                                {room.multiPriceEgp}{' '}
                                <span className="text-[10px] text-[#A855F7]">{t.egpPerHr}</span>
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Controllers Selector: Single (2 Controllers) vs Multi (4 Controllers) */}
                  <div className="space-y-2 pt-1">
                    <label className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                      <Gamepad2 className="h-4 w-4 text-[#00E5FF]" />
                      {t.controllerCountLabel}
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['single', 'multi'] as const).map((tier) => {
                        const selected = playMode === tier;
                        const rateVal =
                          tier === 'single'
                            ? activeRoom.singlePriceEgp
                            : activeRoom.multiPriceEgp;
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
                  </div>
                </section>

                {/* Installed Games Library */}
                <section className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    {t.installedGames}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {venue.games.map((game) => (
                      <span
                        key={game}
                        className="rounded-xl border border-white/10 bg-[#131A33] px-3 py-1.5 text-xs font-bold text-slate-100"
                      >
                        {game}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Venue Amenities */}
                <section className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    {t.amenities}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {venue.amenities.map((a) => {
                      const Icon = AMENITY_ICONS[a];
                      return (
                        <span
                          key={a}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#131A33]/80 px-3 py-1.5 text-xs font-semibold text-slate-200"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#00E5FF]" />
                          {lang === 'ar' ? AMENITY_LABELS[a].ar : AMENITY_LABELS[a].en}
                        </span>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {step === 2 && (
              <div className="space-y-5">
                {/* Summary of Selected Room & Controllers */}
                <div className="flex items-center justify-between rounded-2xl border border-[#00E5FF]/25 bg-[#131A33] p-4">
                  <div>
                    <div className="text-xs font-bold text-[#00E5FF]">
                      {activeRoom.console} • {t.controllerTierTag(playMode)}
                    </div>
                    <div className="text-base font-extrabold text-white">
                      {lang === 'ar' ? activeRoom.nameAr : activeRoom.nameEn}
                    </div>
                  </div>
                  <div className="text-end tabular-nums">
                    <span className="text-lg font-black text-white">{hourlyRate}</span>
                    <span className="block text-[11px] font-bold text-slate-400">
                      {t.egpPerHr}
                    </span>
                  </div>
                </div>

                {/* Pick Time Slot */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#00E5FF]" />
                    {t.pickTimeSlot}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {slots.map((slot, idx) => (
                      <button
                        key={slot}
                        id={`timeslot-${idx}`}
                        type="button"
                        onClick={() => setTimeSlotIdx(idx)}
                        className={`rounded-xl border py-2.5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                          timeSlotIdx === idx
                            ? 'border-[#00E5FF] bg-[#00E5FF] text-[#0B0F1E] shadow-[0_0_16px_rgba(0,229,255,0.35)]'
                            : 'border-white/10 bg-[#131A33] text-slate-200 hover:border-white/25'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pick Duration (1h, 2h, 3h, Open Time ∞) */}
                <div className="space-y-2">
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

                  {/* Open Time billing note */}
                  {isOpenTime && (
                    <div className="flex items-center gap-2 rounded-2xl border border-[#A855F7]/40 bg-[#A855F7]/12 px-3.5 py-2.5 text-xs font-bold text-purple-200">
                      <InfinityIcon className="h-4 w-4 text-[#00E5FF] shrink-0" />
                      <span>{t.openTimeBillingNote}</span>
                    </div>
                  )}
                </div>

                {/* Auto-Attached Logged-In Gamer Account Banner */}
                <div className="rounded-2xl border border-[#00E5FF]/25 bg-[#131A33]/90 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-400">
                    {t.bookingAttachedAccount}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-extrabold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-4 w-4 text-[#00E5FF]" />
                      {lang === 'ar'
                        ? `${gamer.nameAr} (${gamer.nameEn})`
                        : `${gamer.nameEn} (${gamer.nameAr})`}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 text-[#00E5FF] tabular-nums"
                      dir="ltr"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {gamer.phone}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && confirmedBooking && (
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

                {/* Digital Booking Pass */}
                <div className="w-full rounded-3xl border border-[#00E5FF]/35 bg-gradient-to-br from-[#131A33] via-[#131A33] to-[#1D1640] p-5 shadow-[0_0_32px_rgba(0,229,255,0.18)]">
                  <div className="flex flex-col sm:flex-row items-center gap-5">
                    <BookingQrSvg seed={confirmedBooking.code} />

                    <div className="flex-1 text-start space-y-2.5 w-full">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {t.bookingCodeLabel}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {confirmedBooking.duration === 'open' && (
                            <span className="inline-flex items-center gap-1 rounded-lg border border-[#A855F7]/60 bg-[#A855F7]/25 px-2 py-0.5 text-[11px] font-black text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                              <InfinityIcon className="h-3 w-3 text-[#00E5FF]" />
                              {t.openTimeLabel}
                            </span>
                          )}
                          <span className="rounded-lg bg-[#00E5FF]/15 px-2.5 py-0.5 text-sm font-black tracking-wider text-[#00E5FF] tabular-nums">
                            {confirmedBooking.code}
                          </span>
                        </div>
                      </div>

                      <div className="text-base font-black text-white">
                        {lang === 'ar'
                          ? confirmedBooking.venueNameAr
                          : confirmedBooking.venueNameEn}
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl bg-[#0B0F1E]/75 p-2.5 border border-white/8">
                          <span className="block text-[10px] text-slate-400">
                            {t.step1Title}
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
                            {confirmedBooking.timeSlot}
                          </span>
                          <span className="text-[11px] text-purple-300 font-bold">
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
                </div>

                {/* Live Portal Sync Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/40 bg-[#A855F7]/15 px-4 py-1.5 text-xs font-bold text-purple-200">
                  <Sparkles className="h-3.5 w-3.5 text-[#A855F7]" />
                  <span>{t.bookingSyncedNote}</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sticky Footer Actions */}
          <div className="shrink-0 border-t border-white/10 bg-[#131A33]/95 px-5 pt-3.5 safe-bottom-lg">
            {step === 1 && (
              <div className="flex items-center justify-between gap-3">
                <div className="tabular-nums">
                  <span className="block text-[11px] text-slate-400">
                    {t.hourlyRateLabel} ({t.controllerTierTag(playMode)})
                  </span>
                  <span className="text-lg font-black text-white">
                    {hourlyRate} <span className="text-xs text-[#00E5FF]">{t.egpPerHr}</span>
                  </span>
                </div>
                <button
                  id="btn-booking-step-1-next"
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] px-6 py-3 text-sm font-black text-[#0B0F1E] shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:brightness-110 transition-all cursor-pointer"
                >
                  {t.continueBtn}
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-2xl border border-white/15 bg-[#0B0F1E] px-4 py-3 text-xs sm:text-sm font-bold text-slate-300 hover:text-white cursor-pointer"
                >
                  {t.backBtn}
                </button>
                <div className="flex items-center gap-3">
                  <div className="text-end tabular-nums">
                    <span className="block text-[10px] text-slate-400">
                      {isOpenTime ? t.hourlyRateLabel : t.totalPrice}
                    </span>
                    <span className="text-base sm:text-lg font-black text-[#00E5FF]">
                      {isOpenTime
                        ? `${hourlyRate} ${t.egpPerHr}`
                        : `${estimatedTotalEgp} ${t.egp}`}
                    </span>
                  </div>
                  <button
                    id="btn-confirm-booking"
                    type="button"
                    onClick={handleConfirm}
                    className="rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#A855F7] px-5 sm:px-6 py-3 text-xs sm:text-sm font-black text-white shadow-[0_0_24px_rgba(0,229,255,0.35)] hover:brightness-110 transition-all cursor-pointer"
                  >
                    {t.confirmBookingBtn}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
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
                  <CalendarCheck className="h-4 w-4" />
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
