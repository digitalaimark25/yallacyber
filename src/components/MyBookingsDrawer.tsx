import { AnimatePresence, motion } from 'framer-motion';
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
  Users,
  X,
} from 'lucide-react';
import { getCopy } from '../data/translations';
import type { BookingRecord, GamerProfile, Language } from '../types';

interface MyBookingsDrawerProps {
  isOpen: boolean;
  lang: Language;
  gamer: GamerProfile;
  activeBookings: BookingRecord[];
  pastBookings: BookingRecord[];
  onClose: () => void;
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

export function MyBookingsDrawer({
  isOpen,
  lang,
  gamer,
  activeBookings,
  pastBookings,
  onClose,
}: MyBookingsDrawerProps) {
  const t = getCopy(lang);
  const progressPct = Math.min(100, Math.round((gamer.loyaltyPoints / gamer.nextRewardPoints) * 100));
  const remainingPts = Math.max(0, gamer.nextRewardPoints - gamer.loyaltyPoints);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex h-[100dvh] justify-end bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            id="my-bookings-drawer"
            initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[100dvh] w-full max-w-md flex-col border-s border-white/12 bg-[#0B0F1E] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#131A33]/90 px-5 pb-4 pt-4 safe-top">
              <div className="flex items-center gap-2">
                <Ticket className="h-5 w-5 text-[#00E5FF]" />
                <h2 className="text-lg font-black text-white">{t.myBookingsBtn}</h2>
              </div>
              <button
                id="btn-close-my-bookings"
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-xl border border-white/12 bg-[#0B0F1E] p-2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 safe-bottom-lg space-y-6">
              {/* Simulated Logged-In Gamer Profile & Loyalty Card */}
              <section className="rounded-3xl border border-[#00E5FF]/30 bg-gradient-to-br from-[#131A33] via-[#151D3B] to-[#231445] p-4 space-y-3.5 shadow-[0_10px_30px_-12px_rgba(0,229,255,0.28)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#A855F7] text-[#0B0F1E] font-black text-lg shadow-lg">
                      <User className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-[#00E5FF]">
                        {t.loggedInAs}
                      </span>
                      <div className="text-base font-black text-white">
                        {lang === 'ar'
                          ? `${gamer.nameAr} | ${gamer.nameEn}`
                          : `${gamer.nameEn} | ${gamer.nameAr}`}
                      </div>
                      <div
                        className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300 tabular-nums"
                        dir="ltr"
                      >
                        <Phone className="h-3 w-3 text-[#00E5FF]" />
                        <span>{gamer.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Loyalty Progress */}
                <div className="rounded-2xl border border-white/10 bg-[#0B0F1E]/75 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-purple-200">
                      <Award className="h-4 w-4 text-[#A855F7]" />
                      {t.loyaltyPointsLabel}
                    </span>
                    <span className="font-black text-[#00E5FF] tabular-nums">
                      {gamer.loyaltyPoints} / {gamer.nextRewardPoints} {t.ptsSuffix}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#A855F7] transition-all duration-500"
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
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#00E5FF] flex items-center gap-1.5">
                  <Gamepad2 className="h-4 w-4" />
                  {t.activeReservationsTitle} ({activeBookings.length})
                </h3>

                {activeBookings.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-[#131A33]/50 p-5 text-center text-xs text-slate-400">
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
                          <span className="rounded-lg bg-[#00E5FF]/15 px-2 py-0.5 text-xs font-black text-[#00E5FF] tabular-nums">
                            {bk.code}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#0B0F1E] px-2 py-1 text-slate-200">
                            <Clock className="h-3 w-3 text-[#00E5FF]" />
                            {bk.timeSlot}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#0B0F1E] px-2 py-1 text-slate-200">
                            <Users className="h-3 w-3 text-[#A855F7]" />
                            {t.playerCountTag(bk.playerCount)}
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
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <History className="h-4 w-4 text-[#A855F7]" />
                  {t.pastHistoryTitle} ({pastBookings.length})
                </h3>

                <div className="space-y-2.5">
                  {pastBookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="rounded-2xl border border-white/10 bg-[#131A33]/75 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-white">
                          {lang === 'ar' ? bk.venueNameAr : bk.venueNameEn}
                        </span>
                        <span className="text-xs font-black text-emerald-300 tabular-nums">
                          {bk.finalEgp ?? bk.estimatedTotalEgp ?? bk.hourlyRateEgp} {t.egp}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                        <span>
                          {lang === 'ar' ? bk.roomLabelAr : bk.roomLabelEn} •{' '}
                          {t.playerCountTag(bk.playerCount)}
                        </span>
                        <span className="font-bold text-slate-300">
                          {formatPlayedDuration(bk.actualDurationSec, lang)}
                          {bk.dateLabelAr || bk.dateLabelEn
                            ? ` • ${lang === 'ar' ? bk.dateLabelAr : bk.dateLabelEn}`
                            : ''}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
