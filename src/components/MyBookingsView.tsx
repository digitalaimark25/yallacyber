import {
  Award,
  Check,
  Clock,
  Copy,
  Crown,
  Gamepad2,
  Gift,
  History,
  Infinity as InfinityIcon,
  Phone,
  Share2,
  Ticket,
  User,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { getCopy } from '../data/translations';
import type { BookingRecord, GamerProfile, Language, VenueLoyalty } from '../types';

interface MyBookingsViewProps {
  lang: Language;
  gamer: GamerProfile;
  activeBookings: BookingRecord[];
  pastBookings: BookingRecord[];
  venueLoyalty: VenueLoyalty[];
  walletBalanceEgp: number;
  referralCode: string;
  referralCount: number;
  onClaimFreeHour: (venueId: string) => void;
  onCopyReferralCode: () => void;
  onSimulateReferral: () => void;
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
  venueLoyalty,
  walletBalanceEgp,
  referralCode,
  referralCount,
  onClaimFreeHour,
  onCopyReferralCode,
  onSimulateReferral,
}: MyBookingsViewProps) {
  const t = getCopy(lang);
  const [subTab, setSubTab] = useState<'bookings' | 'loyalty'>('bookings');
  const [copiedJustNow, setCopiedJustNow] = useState(false);

  const handleCopy = () => {
    onCopyReferralCode();
    setCopiedJustNow(true);
    window.setTimeout(() => setCopiedJustNow(false), 1800);
  };

  const whatsappText = encodeURIComponent(
    lang === 'ar'
      ? `احجز أوضة بلايستيشن VIP في القاهرة من غير مكالمات على يلا سايبر! استخدم كود الدعوة بتاعي (${referralCode}) لما تسجل: https://yallacyber.vercel.app`
      : `Book private PlayStation VIP rooms in Cairo instantly on Yalla Cyber! Use my referral code (${referralCode}) when you sign up: https://yallacyber.vercel.app`
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;
  const referralsRemaining = Math.max(0, 5 - referralCount);

  return (
    <div className="mx-auto max-w-2xl space-y-5 pb-2">
      {/* Simulated Logged-In Gamer Profile Card */}
      <section className="rounded-3xl border border-[#00E5FF]/30 bg-gradient-to-br from-[#131A33] via-[#151D3B] to-[#231445] p-4 sm:p-5 shadow-[0_10px_30px_-12px_rgba(0,229,255,0.28)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#A855F7] text-[#0B0F1E] font-black shadow-lg">
              <User className="h-6 w-6" />
            </div>
            <div className="min-w-0 text-start">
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

          {/* Quick Wallet Balance Pill */}
          <button
            type="button"
            onClick={() => setSubTab('loyalty')}
            className="shrink-0 rounded-2xl border border-[#00E5FF]/35 bg-[#0B0F1E]/75 px-3 py-2 text-end hover:border-[#00E5FF] transition-colors cursor-pointer tabular-nums"
          >
            <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-slate-400">
              <Wallet className="h-3 w-3 text-[#00E5FF]" />
              {t.walletTitle}
            </span>
            <span className="text-sm font-black text-[#00E5FF]">
              {walletBalanceEgp} {t.egp}
            </span>
          </button>
        </div>

        {/* Clean 2-Pill Sub-Tab Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#0B0F1E]/75 p-1">
          <button
            id="subtab-bookings"
            type="button"
            onClick={() => setSubTab('bookings')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition-all cursor-pointer ${
              subTab === 'bookings'
                ? 'bg-[#00E5FF] text-[#0B0F1E] shadow-[0_0_14px_rgba(0,229,255,0.35)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Ticket className="h-3.5 w-3.5" />
            <span>{t.bookingsSubTab}</span>
          </button>
          <button
            id="subtab-loyalty"
            type="button"
            onClick={() => setSubTab('loyalty')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition-all cursor-pointer ${
              subTab === 'loyalty'
                ? 'bg-gradient-to-r from-[#A855F7] to-[#00E5FF] text-white shadow-[0_0_16px_rgba(168,85,247,0.35)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>{t.walletLoyaltySubTab}</span>
          </button>
        </div>
      </section>

      {subTab === 'bookings' ? (
        <>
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
                          <Crown className="h-3.5 w-3.5 text-[#A855F7]" />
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

          {/* Past Session History */}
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
                  <div className="flex items-center justify-between gap-3">
                    <span className="min-w-0 flex-1 truncate text-sm font-extrabold text-white">
                      {lang === 'ar' ? bk.venueNameAr : bk.venueNameEn}
                    </span>
                    <span className="shrink-0 text-sm font-black text-[#00E5FF] tabular-nums">
                      {bk.finalEgp ?? bk.estimatedTotalEgp ?? bk.hourlyRateEgp} {t.egp}
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 truncate">
                    {lang === 'ar' ? bk.roomLabelAr : bk.roomLabelEn} •{' '}
                    {t.controllerTierTag(bk.playMode)}
                  </div>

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
        </>
      ) : (
        <>
          {/* Yalla Cyber Wallet Card */}
          <section className="rounded-3xl border border-[#00E5FF]/35 bg-gradient-to-br from-[#131A33] via-[#10223A] to-[#131A33] p-5 space-y-2 shadow-[0_10px_30px_-12px_rgba(0,229,255,0.25)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#00E5FF]/20 text-[#00E5FF]">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-black text-white">{t.walletTitle}</h2>
                  <p className="text-[11px] text-slate-300">{t.walletSubtitle}</p>
                </div>
              </div>
              <div className="text-end tabular-nums">
                <span className="text-2xl sm:text-3xl font-black text-[#00E5FF]">
                  {walletBalanceEgp}
                </span>
                <span className="ms-1 text-xs font-bold text-slate-200">{t.egp}</span>
              </div>
            </div>
          </section>

          {/* Referral Tracker Card (5 Referrals = 100 EGP Credit) */}
          <section className="rounded-3xl border border-[#A855F7]/35 bg-[#131A33] p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-1.5">
                  <UserPlus className="h-4 w-4 text-[#A855F7]" />
                  {t.referralTitle}
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  {t.referralSubtitle(referralsRemaining)}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#A855F7]/20 border border-[#A855F7]/40 px-2.5 py-1 text-[11px] font-extrabold text-purple-200 tabular-nums">
                {t.referralProgressLabel(referralCount)}
              </span>
            </div>

            {/* 5-Step Visual Progress Tracker */}
            <div className="grid grid-cols-5 gap-2">
              {[0, 1, 2, 3, 4].map((idx) => {
                const filled = idx < referralCount;
                return (
                  <div
                    key={idx}
                    className={`flex h-9 items-center justify-center rounded-xl border text-xs font-black transition-all ${
                      filled
                        ? 'border-[#00E5FF] bg-[#00E5FF]/20 text-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.28)]'
                        : 'border-white/10 bg-[#0B0F1E]/75 text-slate-500'
                    }`}
                  >
                    {filled ? <Check className="h-4 w-4" /> : idx + 1}
                  </div>
                );
              })}
            </div>

            {/* Referral Code + Copy & Share on WhatsApp */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex-1 min-w-[140px] flex items-center justify-between rounded-2xl border border-white/12 bg-[#0B0F1E] px-3.5 py-2.5">
                <span className="font-mono text-sm font-black tracking-widest text-[#00E5FF]">
                  {referralCode}
                </span>
                <button
                  id="btn-copy-referral"
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-200 hover:text-[#00E5FF] cursor-pointer"
                >
                  {copiedJustNow ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{t.copyCodeBtn}</span>
                </button>
              </div>

              <a
                id="btn-share-whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 px-4 py-2.5 text-xs font-black text-[#0B0F1E] hover:brightness-110 transition-all"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{t.shareWhatsappBtn}</span>
              </a>
            </div>

            {/* Dev/Demo Test Link */}
            <div className="pt-1 text-center">
              <button
                id="btn-simulate-referral-card"
                type="button"
                onClick={onSimulateReferral}
                className="text-[11px] font-bold text-slate-400 underline decoration-dotted hover:text-[#00E5FF] cursor-pointer"
              >
                {t.simulateReferralBtn}
              </button>
            </div>
          </section>

          {/* Per-Venue Loyalty Section (10 Hours = 1 Free Hour at THAT Venue) */}
          <section className="space-y-3">
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#00E5FF] flex items-center gap-1.5">
                <Award className="h-4 w-4" />
                {t.venueLoyaltyTitle}
              </h2>
              <p className="text-[11px] text-slate-400 mt-0.5">{t.venueLoyaltySub}</p>
            </div>

            <div className="space-y-3">
              {venueLoyalty.map((item) => {
                const isReady = item.hoursPlayed >= 10;
                const displayHrs = Math.min(10, item.hoursPlayed);
                const pct = Math.round((displayHrs / 10) * 100);
                const left = Math.max(0, 10 - item.hoursPlayed);
                const vName = lang === 'ar' ? item.venueNameAr : item.venueNameEn;

                return (
                  <div
                    key={item.venueId}
                    id={`venue-loyalty-${item.venueId}`}
                    className={`rounded-2xl border p-4 space-y-2.5 ${
                      isReady
                        ? 'border-emerald-400/55 bg-gradient-to-br from-[#131A33] to-emerald-950/40 shadow-[0_0_22px_-6px_rgba(16,185,129,0.4)]'
                        : 'border-white/10 bg-[#131A33]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-white truncate">
                        {vName}
                      </span>
                      <span
                        className={`shrink-0 text-xs font-black tabular-nums ${
                          isReady ? 'text-emerald-300' : 'text-[#00E5FF]'
                        }`}
                      >
                        {item.hoursPlayed} / 10 {lang === 'ar' ? 'ساعة' : 'hrs'}
                      </span>
                    </div>

                    {/* RTL-Aware Progress Bar */}
                    <div
                      dir={lang === 'ar' ? 'rtl' : 'ltr'}
                      className="flex justify-start h-2 w-full overflow-hidden rounded-full bg-white/10"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isReady
                            ? 'bg-emerald-400'
                            : lang === 'ar'
                              ? 'bg-gradient-to-l from-[#00E5FF] to-[#A855F7]'
                              : 'bg-gradient-to-r from-[#00E5FF] to-[#A855F7]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      {isReady ? (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-300">
                            <Gift className="h-3 w-3" />
                            {t.freeHourReadyBadge}
                          </span>
                          <button
                            id={`btn-claim-free-hour-${item.venueId}`}
                            type="button"
                            onClick={() => onClaimFreeHour(item.venueId)}
                            className="rounded-xl bg-[#00E5FF] px-3 py-1.5 text-[11px] font-black text-[#0B0F1E] hover:brightness-110 cursor-pointer"
                          >
                            {t.claimFreeHourBtn}
                          </button>
                        </>
                      ) : (
                        <span className="text-[11px] font-semibold text-slate-400">
                          {t.hoursLeftNote(left, vName)}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
