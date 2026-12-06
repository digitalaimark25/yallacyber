import { motion } from 'framer-motion';
import { useEffect } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      id="yalla-splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col items-center justify-center bg-[#0B0F1E] px-6 safe-top safe-bottom select-none overflow-hidden"
      dir="ltr"
    >
      {/* Subtle radial ambient glow behind logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: [0, 0.8, 0.55], scale: [0.7, 1.1, 1] }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,229,255,0.22) 0%, rgba(168,85,247,0.18) 52%, transparent 75%)',
        }}
      />

      <div className="relative flex flex-col items-center">
        {/* Custom Vector SVG: Controller + Location Pin + Fast-Forward Arrows */}
        <svg
          viewBox="0 0 280 215"
          className="w-60 sm:w-72 h-auto overflow-visible"
          aria-label="Yalla Cyber Logo"
        >
          <defs>
            <linearGradient id="yc-neon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="52%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <linearGradient id="yc-arrow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="65%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <filter id="yc-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 0.0s - 0.6s: Location Pin Outer & Inner Neon Stroke Draw */}
          <motion.path
            d="M140 16 C178 16 206 44 206 82 C206 130 156 176 140 198 C124 176 74 130 74 82 C74 44 102 16 140 16 Z"
            fill="none"
            stroke="url(#yc-neon-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#yc-glow)"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 0.58, ease: 'easeInOut' }}
          />
          <motion.path
            d="M140 28 C170 28 194 52 194 82 C194 121 154 159 140 178 C126 159 86 121 86 82 C86 52 110 28 140 28 Z"
            fill="none"
            stroke="url(#yc-neon-grad)"
            strokeWidth="1.8"
            strokeOpacity="0.65"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeInOut' }}
          />

          {/* 0.0s - 0.6s: Stylized Gaming Controller Outline */}
          <motion.path
            d="M84 48 C62 48 44 64 36 92 L24 134 C19 152 29 167 45 167 C57 167 66 159 73 147 L88 124 C96 116 108 113 140 113 C172 113 184 116 192 124 L207 147 C214 159 223 167 235 167 C251 167 261 152 256 134 L244 92 C236 64 218 48 196 48 C178 48 167 57 140 57 C113 57 102 48 84 48 Z"
            fill="#0B0F1E"
            fillOpacity="0.88"
            stroke="url(#yc-neon-grad)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#yc-glow)"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 0.88 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />

          {/* Controller D-Pad (Left, Cyan) */}
          <motion.g
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: 0.36, ease: 'easeOut' }}
            style={{ transformOrigin: '76px 90px' }}
          >
            <rect x="70" y="71" width="12" height="14" rx="4" fill="#00E5FF" />
            <rect x="70" y="95" width="12" height="14" rx="4" fill="#00E5FF" />
            <rect x="57" y="84" width="14" height="12" rx="4" fill="#00E5FF" />
            <rect x="81" y="84" width="14" height="12" rx="4" fill="#00E5FF" />
          </motion.g>

          {/* Controller Action Buttons (Right, Purple) */}
          <motion.g
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: 0.4, ease: 'easeOut' }}
            style={{ transformOrigin: '204px 90px' }}
          >
            <circle cx="204" cy="76" r="6.5" fill="#A855F7" />
            <circle cx="204" cy="104" r="6.5" fill="#A855F7" />
            <circle cx="190" cy="90" r="6.5" fill="#38BDF8" />
            <circle cx="218" cy="90" r="6.5" fill="#C084FC" />
          </motion.g>

          {/* 0.6s - 1.0s: Center Fast-Forward Play Arrows with Cyan Glow Pulse */}
          <motion.g
            initial={{ opacity: 0, scale: 0.35, x: -12 }}
            animate={{
              opacity: 1,
              scale: [0.35, 1.12, 1],
              x: 0,
            }}
            transition={{
              duration: 0.4,
              delay: 0.6,
              times: [0, 0.65, 1],
              ease: 'easeOut',
            }}
            style={{ transformOrigin: '140px 92px' }}
            filter="url(#yc-glow)"
          >
            <path
              d="M112 65 L146 92 L112 119 Z"
              fill="url(#yc-arrow-grad)"
              stroke="#0B0F1E"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M138 65 L174 92 L138 119 Z"
              fill="url(#yc-arrow-grad)"
              stroke="#0B0F1E"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Cyan Glow Pulse Ring on Arrows (0.65s - 1.0s) */}
          <motion.circle
            cx="142"
            cy="92"
            r="26"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="2.5"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.85, 0], scale: [0.6, 1.55, 1.8] }}
            transition={{ duration: 0.45, delay: 0.65, ease: 'easeOut' }}
            style={{ transformOrigin: '142px 92px' }}
          />
        </svg>

        {/* 1.0s - 1.5s: Integrated Bilingual Lockup + Wave Swoosh */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.98, ease: 'easeOut' }}
          className="mt-1 flex flex-col items-center"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            {/* English slanted bold lockup */}
            <div className="flex flex-col items-end leading-[0.95] -skew-x-10">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Yalla
              </span>
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Cyber
              </span>
            </div>

            {/* Glowing Cyan-Purple Wave Swoosh */}
            <svg viewBox="0 0 74 36" className="w-14 sm:w-16 h-9 overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="yc-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
              <motion.path
                d="M4 26 C18 32, 26 24, 38 14 C49 4, 62 6, 70 18"
                fill="none"
                stroke="url(#yc-wave-grad)"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 1.02, ease: 'easeOut' }}
                style={{ filter: 'drop-shadow(0 0 8px rgba(0,229,255,0.65))' }}
              />
              <motion.path
                d="M28 28 L66 28"
                fill="none"
                stroke="url(#yc-wave-grad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.35, delay: 1.12, ease: 'easeOut' }}
              />
            </svg>

            {/* Arabic bold lockup */}
            <div
              className="flex flex-col items-start leading-[1.02]"
              style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
            >
              <span className="text-3xl sm:text-4xl font-black text-white">يلا</span>
              <span className="text-3xl sm:text-4xl font-black text-white">سايبر</span>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.3, delay: 1.18 }}
            className="mt-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#00E5FF]"
          >
            CAIRO GAMING LOUNGES
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}
