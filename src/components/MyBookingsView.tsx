import {
  Award,
  Clock,
  Crown,
  Gamepad2,
  History,
  Infinity as InfinityIcon,
  Phone,
  Ticket,
  User,
} from 'lucide-react';
import { getCopy } from '../data/translations';
import type { BookingRecord, GamerProfile, Language } from '../types';

interface MyBookingsViewProps {
  lang: Language;
  gamer: GamerProfile;
  activeBookings: BookingRecord[];
  pastBookings: BookingRecord[];
}

function formatPlayedDuration(sec: number | undefined, lang: Language): string {
  if (!sec) return lang === 'ar' ? 'ساعة' : '1h 00m';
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

export function MyBookingsView({
  lang,
  gamer,
  activeBookings,
  pastBookings,
}: MyBookingsViewProps) {
  const t = getCopy(lang);
  const progressPct = Math.min(
    100,
    Math.round((gamer.loyaltyPoints / gamer.nextRewardPoints) * 100)
  );
  const remainingPts = Math.max(0, gamer.nextRewardPoints - gamer.loyaltyPoints);

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-2">
      {/* Simulated Logged-In Gamer Profile & Loyalty Card */}
      <section className="rounded-3xl border border-[#00E5FF]/30 bg-gradient-to-br from-[#131A33] via-[#151D3B] to-[#231445] p-5 space-y-4 shadow-[0_10px_30px_-12px_rgba(0,229,255,0.28)]">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#A855F7] text-[#0B0F1E] font-black shadow-lg">
            <User className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1 text-start">
            <span className="block text-[11px] font-bold text-[#00E5FF]">
              {t.loggedInAs}
            </span>
            <h1 className="text-lg font-black text-white truncate">
              {lang === 'ar' ? gamer.nameAr : gamer.nameEn}
            </h1>
            <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 tabular-nums">
              <Phone className="h-3 w-3 shrink-0 text-[#00E5FF]" />
              <span dir="ltr">{gamer.phone}</span>
            </div>
          </div>
        </div>

        {/* Loyalty Progress (RTL-aware fill direction) */}
        <div className="rounded-2xl border border-white/10 bg-[#0B0F1E]/75 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-extrabold text-purple-200">
              <Award className="h-4 w-4 text-[#A855F7]" />
              {t.loyaltyPointsLabel}
            </span>
            <span className="font-black text-[#00E5FF] tabular-nums">
              {gamer.loyaltyPoints} / {gamer.nextRewardPoints} {t.ptsSuffix}
            </span>
          </div>
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="flex justify-start h-2 w-full overflow-hidden rounded-full bg-white/10"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                lang === 'ar'
                  ? 'bg-gradient-to-l from-[#00E5FF] to-[#A855F7]'
                  : 'bg-gradient-to-r from-[#00E5FF] to-[#A855F7]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-[11px] font-semibold text-slate-300">
            {t.loyaltyRewardNote(remainingPts)}
          </p>
        </div>
      </section>

      {/* Active Reservations */}
      <section className="space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#00E5FF] flex items-center gap-1.5">
          <Ticket className="h-4 w-4" />
          {t.activeReservationsTitle} ({activeBookings.length})
        </h2>

        {activeBookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#131A33]/50 p-6 text-center text-xs text-slate-400">
            {t.noActiveBookings}
          </div>
        ) : (
          <div className="space-y-3">
            {activeBookings.map((bk) => (
              <div
                key={bk.id}
                className="rounded-2xl border border-[#00E5FF]/35 bg-[#131A33] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-black text-white">
                      {lang === 'ar' ? bk.venueNameAr : bk.venueNameEn}
                    </div>
                    <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                      {bk.roomType === 'vip' ? (
                        <Crown className="h-3.5 w-3.5 text-[#A855F7]" />
                      ) : (
                        <Gamepad2 className="h-3.5 w-3.5 text-[#00E5FF]" />
                      )}
                      <span>{lang === 'ar' ? bk.roomLabelAr : bk.roomLabelEn}</span>
                    </div>
                  </div>
                  <span className="rounded-lg bg-white/8 px-2 py-0.5 text-[11px] font-bold text-slate-300 tabular-nums">
                    {bk.code}
                  </span>
                </div>

                {/* 4-Digit Check-In PIN Display */}
                <div className="rounded-2xl border border-[#00E5FF]/35 bg-[#0B0F1E]/85 p-3 text-center space-y-2">
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#00E5FF]">
                    {t.bookingCodeLabel}
                  </span>
                  <div className="flex items-center justify-center gap-2" dir="ltr">
                    {bk.pin.split('').map((digit, i) => (
                      <span
                        key={i}
                        className="flex h-11 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/65 bg-[#131A33] font-mono text-xl font-black text-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.3)]"
                      >
                        {digit}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] font-semibold text-slate-300">
                    {t.bookingConfirmedSub}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#0B0F1E] px-2 py-1 text-slate-200">
                    <Clock className="h-3 w-3 text-[#00E5FF]" />
                    {lang === 'ar' ? bk.bookingDateLabelAr : bk.bookingDateLabelEn} •{' '}
                    {bk.timeSlot}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#0B0F1E] px-2 py-1 text-slate-200">
                    <Gamepad2 className="h-3 w-3 text-[#A855F7]" />
                    {t.controllerTierTag(bk.playMode)}
                  </span>
                  {bk.duration === 'open' ? (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#A855F7]/50 bg-[#A855F7]/20 px-2 py-1 text-purple-200">
                      <InfinityIcon className="h-3 w-3 text-[#00E5FF]" />
                      {t.openTimeLabel}
                    </span>
                  ) : (
                    <span className="rounded-lg bg-[#0B0F1E] px-2 py-1 text-[#00E5FF]">
                      {t.durationLabel(bk.duration)}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-white/8 pt-2 text-xs">
                  <span className="text-slate-400">
                    {bk.duration === 'open' ? t.openTimeBillingNote : t.totalPrice}
                  </span>
                  <span className="font-black text-[#00E5FF] tabular-nums shrink-0">
                    {bk.duration === 'open'
                      ? `${bk.hourlyRateEgp} ${t.egpPerHr}`
                      : `${bk.estimatedTotalEgp} ${t.egp}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Past Session History (3-row non-colliding mobile layout) */}
      <section className="space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
          <History className="h-4 w-4 text-[#A855F7]" />
          {t.pastHistoryTitle} ({pastBookings.length})
        </h2>

        <div className="space-y-2.5">
          {pastBookings.map((bk) => (
            <div
              key={bk.id}
              className="rounded-2xl border border-white/10 bg-[#131A33]/75 p-4 space-y-1.5"
            >
              {/* Row 1: Cafe Name + Cyan Price */}
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 flex-1 truncate text-sm font-extrabold text-white">
                  {lang === 'ar' ? bk.venueNameAr : bk.venueNameEn}
                </span>
                <span className="shrink-0 text-sm font-black text-[#00E5FF] tabular-nums">
                  {bk.finalEgp ?? bk.estimatedTotalEgp ?? bk.hourlyRateEgp} {t.egp}
                </span>
              </div>

              {/* Row 2: Room Type & Controller Tier */}
              <div className="text-xs text-slate-400 truncate">
                {lang === 'ar' ? bk.roomLabelAr : bk.roomLabelEn} •{' '}
                {t.controllerTierTag(bk.playMode)}
              </div>

              {/* Row 3: Duration & Date */}
              <div className="text-[11px] font-bold text-slate-300">
                {formatPlayedDuration(bk.actualDurationSec, lang)}
                {bk.dateLabelAr || bk.dateLabelEn
                  ? ` • ${lang === 'ar' ? bk.dateLabelAr : bk.dateLabelEn}`
                  : ''}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
