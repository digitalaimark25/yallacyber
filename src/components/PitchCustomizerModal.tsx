import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles, Wrench, X } from 'lucide-react';
import { useState } from 'react';
import { CAIRO_DISTRICTS } from '../data/locations';
import { getCopy } from '../data/translations';
import type { DistrictId, Language, PitchConfig } from '../types';

interface PitchCustomizerModalProps {
  isOpen: boolean;
  lang: Language;
  config: PitchConfig;
  onClose: () => void;
  onApply: (next: PitchConfig) => void;
  onReset: () => void;
}

export function PitchCustomizerModal({
  isOpen,
  lang,
  config,
  onClose,
  onApply,
  onReset,
}: PitchCustomizerModalProps) {
  const t = getCopy(lang);
  const [cafeName, setCafeName] = useState(
    lang === 'ar' ? config.cafeNameAr : config.cafeNameEn
  );
  const [districtId, setDistrictId] = useState<Exclude<DistrictId, 'all'>>(
    config.districtId
  );
  const [subArea, setSubArea] = useState(
    lang === 'ar' ? config.subAreaAr : config.subAreaEn
  );

  if (!isOpen) return null;

  const selectableDistricts = CAIRO_DISTRICTS.filter(
    (d): d is typeof d & { id: Exclude<DistrictId, 'all'> } => d.id !== 'all'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = cafeName.trim();
    const trimmedArea = subArea.trim();
    if (!trimmedName) return;
    onApply({
      cafeNameEn: trimmedName,
      cafeNameAr: trimmedName,
      districtId,
      subAreaEn: trimmedArea || config.subAreaEn,
      subAreaAr: trimmedArea || config.subAreaAr,
      isCustomized: true,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex h-[100dvh] items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-hidden touch-none safe-top safe-bottom"
        onClick={onClose}
      >
        <motion.div
          id="pitch-customizer-modal"
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md max-h-[90dvh] flex flex-col overflow-hidden overscroll-contain rounded-3xl border border-[#A855F7]/45 bg-[#131A33] shadow-[0_20px_60px_-10px_rgba(168,85,247,0.4)]"
        >
          <div className="shrink-0 flex items-start justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-[#A855F7]/20 to-[#00E5FF]/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#A855F7]/25 text-[#A855F7]">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-white">{t.pitchModalTitle}</h2>
                <p className="text-xs text-slate-300 mt-0.5">{t.pitchModalSub}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y scroll-touch p-5 modal-footer-safe space-y-4"
          >
            <div className="space-y-1.5">
              <label
                htmlFor="pitch-cafe-name"
                className="block text-xs font-bold text-slate-200"
              >
                {t.cafeNameLabel}
              </label>
              <input
                id="pitch-cafe-name"
                type="text"
                required
                value={cafeName}
                onChange={(e) => setCafeName(e.target.value)}
                placeholder={t.cafeNamePlaceholder}
                className="w-full rounded-2xl border border-white/15 bg-[#0B0F1E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#A855F7] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="pitch-district"
                className="block text-xs font-bold text-slate-200"
              >
                {t.districtLabel}
              </label>
              <select
                id="pitch-district"
                value={districtId}
                onChange={(e) =>
                  setDistrictId(e.target.value as Exclude<DistrictId, 'all'>)
                }
                className="w-full rounded-2xl border border-white/15 bg-[#0B0F1E] px-4 py-3 text-sm text-white focus:border-[#A855F7] focus:outline-none"
              >
                {selectableDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {lang === 'ar' ? d.ar : d.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="pitch-subarea"
                className="block text-xs font-bold text-slate-200"
              >
                {t.subAreaLabel}
              </label>
              <input
                id="pitch-subarea"
                type="text"
                value={subArea}
                onChange={(e) => setSubArea(e.target.value)}
                placeholder={t.subAreaPlaceholder}
                className="w-full rounded-2xl border border-white/15 bg-[#0B0F1E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#A855F7] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-[#0B0F1E] px-3.5 py-2.5 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.resetPitchBtn}
              </button>

              <button
                id="btn-apply-pitch"
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#A855F7] px-5 py-2.5 text-xs sm:text-sm font-black text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:brightness-110 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                {t.applyPitchBtn}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
