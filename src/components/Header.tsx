import {
  CalendarCheck,
  Gamepad2,
  Globe,
  RotateCcw,
  Ticket,
  Wrench,
} from 'lucide-react';
import { getCopy } from '../data/translations';
import type { AppMode, GamerProfile, Language } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  mode: AppMode;
  onChangeMode: (mode: AppMode) => void;
  onReplayIntro: () => void;
  onOpenPitchCustomizer: () => void;
  onOpenMyBookings: () => void;
  gamer: GamerProfile;
  activeGamerBookingsCount: number;
  isPitchCustomized: boolean;
  cashierUnreadCount: number;
}

export function Header({
  lang,
  onToggleLang,
  mode,
  onChangeMode,
  onReplayIntro,
  onOpenPitchCustomizer,
  onOpenMyBookings,
  gamer,
  activeGamerBookingsCount,
  isPitchCustomized,
  cashierUnreadCount,
}: HeaderProps) {
  const t = getCopy(lang);

  return (
    <header className="sticky top-0 z-30 safe-top border-b border-white/10 bg-[#0B0F1E]/92 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Top Row: Brand + Quick Action Controls */}
        <div className="flex h-16 items-center justify-between gap-2">
          <BrandLogo compact />

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Logged-in Gamer "My Bookings / حجوزاتي" Drawer Trigger */}
            <button
              id="btn-my-bookings"
              type="button"
              onClick={onOpenMyBookings}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#00E5FF]/35 bg-[#131A33] px-2.5 sm:px-3 text-xs font-extrabold text-white transition-all hover:border-[#00E5FF] hover:bg-[#00E5FF]/12 cursor-pointer"
            >
              <Ticket className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>{t.myBookingsBtn}</span>
              <span className="hidden md:inline text-[11px] font-bold text-[#00E5FF] tabular-nums">
                ({gamer.loyaltyPoints} pts)
              </span>
              {activeGamerBookingsCount > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#00E5FF] px-1 text-[10px] font-black text-[#0B0F1E]">
                  {activeGamerBookingsCount}
                </span>
              )}
            </button>

            {/* Pitch Customizer Button */}
            <button
              id="btn-pitch-customizer"
              type="button"
              onClick={onOpenPitchCustomizer}
              title={t.pitchCustomizer}
              aria-label={t.pitchCustomizer}
              className={`relative inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-all cursor-pointer ${
                isPitchCustomized
                  ? 'border-[#A855F7]/70 bg-[#A855F7]/20 text-purple-200 shadow-[0_0_14px_rgba(168,85,247,0.35)]'
                  : 'border-white/12 bg-[#131A33] text-slate-300 hover:border-[#A855F7]/50 hover:text-white'
              }`}
            >
              <Wrench className="h-3.5 w-3.5 text-[#A855F7]" />
              <span className="hidden lg:inline">{t.pitchCustomizer}</span>
              {isPitchCustomized && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
              )}
            </button>

            {/* Replay Intro Button */}
            <button
              id="btn-replay-intro"
              type="button"
              onClick={onReplayIntro}
              title={t.replayIntro}
              aria-label={t.replayIntro}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/12 bg-[#131A33] px-2.5 text-xs font-bold text-slate-300 transition-all hover:border-[#00E5FF]/50 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span className="hidden xl:inline">{t.replayIntro}</span>
            </button>

            {/* Bilingual Toggle Button (عربي / EN) */}
            <button
              id="btn-lang-toggle"
              type="button"
              onClick={onToggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#00E5FF]/35 bg-[#131A33] px-2.5 sm:px-3 text-xs font-extrabold text-[#00E5FF] transition-all hover:bg-[#00E5FF]/15 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
          </div>
        </div>

        {/* Second Row: Dual-Mode Switcher Pill (Gamer View vs Cafe Reservations Portal) */}
        <div className="pb-3 pt-0.5 flex justify-center">
          <div
            role="tablist"
            aria-label="App Mode Switcher"
            className="inline-grid w-full max-w-md grid-cols-2 rounded-2xl border border-white/10 bg-[#131A33]/95 p-1 shadow-lg"
          >
            <button
              id="mode-tab-gamer"
              role="tab"
              aria-selected={mode === 'gamer'}
              type="button"
              onClick={() => onChangeMode('gamer')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                mode === 'gamer'
                  ? 'bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] text-[#0B0F1E] shadow-[0_0_20px_rgba(0,229,255,0.4)]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
              <span>{t.gamerMode}</span>
            </button>

            <button
              id="mode-tab-cashier"
              role="tab"
              aria-selected={mode === 'cashier'}
              type="button"
              onClick={() => onChangeMode('cashier')}
              className={`relative flex items-center justify-center gap-2 rounded-xl py-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                mode === 'cashier'
                  ? 'bg-gradient-to-r from-[#A855F7] to-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.45)]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{t.cashierMode}</span>
              {cashierUnreadCount > 0 && mode !== 'cashier' && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#00E5FF] px-1.5 text-[11px] font-black text-[#0B0F1E]">
                  {cashierUnreadCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
