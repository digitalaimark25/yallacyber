import { AnimatePresence, motion } from 'framer-motion';
import { Globe, RotateCcw, Settings, UserPlus, Wrench } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getCopy } from '../data/translations';
import type { Language } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  onReplayIntro: () => void;
  onOpenPitchCustomizer: () => void;
  onSimulateReferral: () => void;
  isPitchCustomized: boolean;
}

export function Header({
  lang,
  onToggleLang,
  onReplayIntro,
  onOpenPitchCustomizer,
  onSimulateReferral,
  isPitchCustomized,
}: HeaderProps) {
  const t = getCopy(lang);
  const [isDemoMenuOpen, setIsDemoMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDemoMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsDemoMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDemoMenuOpen]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-30 border-b border-white/10 bg-[#0B0F1E]/95 backdrop-blur-xl pb-2"
      style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}
    >
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6">
        <div className="flex h-12 sm:h-13 items-center justify-between gap-2">
          {/* Start side: Compact Yalla Cyber Logo ONLY */}
          <BrandLogo compact />

          {/* End side: EN / عربي Toggle + Demo Tools (⚙️) Popover ONLY */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              id="btn-lang-toggle"
              type="button"
              onClick={onToggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#00E5FF]/35 bg-[#131A33] px-3 text-xs font-extrabold text-[#00E5FF] transition-all hover:bg-[#00E5FF]/15 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <div className="relative" ref={menuRef}>
              <button
                id="btn-demo-tools"
                type="button"
                onClick={() => setIsDemoMenuOpen((v) => !v)}
                aria-label={t.demoToolsTitle}
                aria-expanded={isDemoMenuOpen}
                className={`relative inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all cursor-pointer ${
                  isPitchCustomized || isDemoMenuOpen
                    ? 'border-[#A855F7]/70 bg-[#A855F7]/20 text-purple-200'
                    : 'border-white/12 bg-[#131A33] text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <Settings className="h-4 w-4" />
                {isPitchCustomized && (
                  <span className="absolute top-1.5 end-1.5 h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                )}
              </button>

              <AnimatePresence>
                {isDemoMenuOpen && (
                  <motion.div
                    id="demo-tools-popover"
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute end-0 mt-2 w-60 overflow-hidden rounded-2xl border border-white/15 bg-[#131A33] p-1.5 shadow-2xl z-50"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {t.demoToolsTitle}
                    </div>
                    <button
                      id="btn-pitch-customizer"
                      type="button"
                      onClick={() => {
                        setIsDemoMenuOpen(false);
                        onOpenPitchCustomizer();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-100 hover:bg-[#A855F7]/20 hover:text-white transition-colors cursor-pointer"
                    >
                      <Wrench className="h-4 w-4 text-[#A855F7]" />
                      <span>{t.pitchCustomizer}</span>
                    </button>
                    <button
                      id="btn-simulate-referral-menu"
                      type="button"
                      onClick={() => {
                        setIsDemoMenuOpen(false);
                        onSimulateReferral();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-100 hover:bg-emerald-500/20 hover:text-white transition-colors cursor-pointer"
                    >
                      <UserPlus className="h-4 w-4 text-emerald-400" />
                      <span>{t.simulateReferralBtn}</span>
                    </button>
                    <button
                      id="btn-replay-intro"
                      type="button"
                      onClick={() => {
                        setIsDemoMenuOpen(false);
                        onReplayIntro();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-100 hover:bg-[#00E5FF]/15 hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4 text-[#00E5FF]" />
                      <span>{t.replayIntro}</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
