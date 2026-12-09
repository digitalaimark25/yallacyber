import { AnimatePresence, motion } from 'framer-motion';
import { BellRing, X } from 'lucide-react';
import type { ToastAlert } from '../types';

interface ToastNotificationProps {
  toast: ToastAlert | null;
  onDismiss: () => void;
}

export function ToastNotification({ toast, onDismiss }: ToastNotificationProps) {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-50 flex justify-center px-4"
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 5rem)' }}
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`pointer-events-auto flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 shadow-2xl backdrop-blur-xl ${
              toast.tone === 'purple'
                ? 'border-[#A855F7]/70 bg-[#1B1238]/95 shadow-[0_0_32px_rgba(168,85,247,0.5)]'
                : toast.tone === 'emerald'
                  ? 'border-emerald-400/60 bg-[#0F2426]/95 shadow-[0_0_28px_rgba(16,185,129,0.4)]'
                  : 'border-[#00E5FF]/70 bg-[#0F1F38]/95 shadow-[0_0_32px_rgba(0,229,255,0.45)]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#A855F7] text-white shadow-lg">
                <BellRing className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-black text-white">{toast.title}</div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">
                  {toast.subtitle}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
