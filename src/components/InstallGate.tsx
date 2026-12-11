import {
  CheckCircle2,
  Download,
  Globe,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
} from 'lucide-react';
import type { Language } from '../types';
import { BrandLogo } from './BrandLogo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface InstallGateProps {
  lang: Language;
  onToggleLang: () => void;
  platform: 'ios' | 'android';
  installPromptEvent: BeforeInstallPromptEvent | null;
}

export function InstallGate({
  lang,
  onToggleLang,
  platform,
  installPromptEvent,
}: InstallGateProps) {
  const isAr = lang === 'ar';

  const iosSteps = [
    {
      icon: Share,
      title: isAr
        ? 'دوس على زرار الشير اللي تحت في سفاري'
        : 'Tap the Share button at the bottom of Safari',
      badge: isAr ? 'أيقونة [↑]' : '[↑] Share',
    },
    {
      icon: PlusSquare,
      title: isAr
        ? 'اختار "إضافة إلى الشاشة الرئيسية" / Add to Home Screen'
        : 'Scroll down and tap "Add to Home Screen"',
      badge: 'Add to Home Screen',
    },
    {
      icon: CheckCircle2,
      title: isAr
        ? 'دوس "إضافة" (Add) وافتح Yalla Cyber من الشاشة الرئيسية'
        : 'Tap "Add" and open Yalla Cyber from your Home Screen',
      badge: isAr ? 'إضافة / Add' : 'Add',
    },
  ];

  const androidSteps = [
    {
      icon: MoreVertical,
      title: isAr
        ? 'دوس على القائمة (⋮) فوق أو زرار تثبيت التطبيق تحت'
        : 'Tap the browser menu (⋮) or the Install App button below',
      badge: '⋮ Menu',
    },
    {
      icon: PlusSquare,
      title: isAr
        ? 'اختار "إضافة إلى الشاشة الرئيسية / تثبيت التطبيق"'
        : 'Tap "Add to Home Screen / Install App"',
      badge: 'Install App',
    },
    {
      icon: CheckCircle2,
      title: isAr
        ? 'افتح تطبيق Yalla Cyber من الشاشة الرئيسية واستمتع بالحجز الفوري'
        : 'Launch Yalla Cyber from your Home Screen',
      badge: isAr ? 'جاهز ✅' : 'Ready ✅',
    },
  ];

  const steps = platform === 'ios' ? iosSteps : androidSteps;

  const handleNativeInstall = async () => {
    if (!installPromptEvent) return;
    try {
      await installPromptEvent.prompt();
    } catch {
      // ignore if browser declines
    }
  };

  return (
    <div
      id="install-pwa-gate"
      className="fixed inset-0 z-40 flex h-full w-full flex-col overflow-y-auto overscroll-y-contain bg-[#0B0F1E] text-slate-100"
      style={{ paddingTop: 'max(14px, env(safe-area-inset-top))' }}
    >
      {/* Top Bar: Logo + EN / عربي Toggle */}
      <div className="mx-auto flex w-full max-w-md items-center justify-between px-5 pb-3">
        <BrandLogo compact />
        <button
          id="btn-gate-lang-toggle"
          type="button"
          onClick={onToggleLang}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#00E5FF]/35 bg-[#131A33] px-3 text-xs font-extrabold text-[#00E5FF] cursor-pointer"
        >
          <Globe className="h-3.5 w-3.5" />
          <span>{isAr ? 'EN' : 'عربي'}</span>
        </button>
      </div>

      {/* Main Centered Install Card */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-8">
        <div className="rounded-3xl border border-[#00E5FF]/30 bg-gradient-to-b from-[#131A33] to-[#10162B] p-6 shadow-[0_16px_48px_-12px_rgba(0,229,255,0.28)] space-y-5">
          <div className="flex flex-col items-center text-center space-y-2.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00E5FF]/20 to-[#A855F7]/25 border border-[#00E5FF]/40 text-[#00E5FF]">
              <Smartphone className="h-7 w-7" />
            </div>
            <h1 className="text-xl font-black text-white leading-snug">
              {isAr
                ? 'نزّل تطبيق يلا سايبر عشان تبدأ'
                : 'Install Yalla Cyber to Continue'}
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr
                ? 'عشان تحجز أسرع وتاخد أفضل تجربة، ضيف الأبليكيشن على الشاشة الرئيسية في ثانيتين:'
                : 'Add the app to your Home Screen for the full native experience:'}
            </p>
          </div>

          {/* Numbered Visual Steps */}
          <div className="space-y-3">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0B0F1E]/80 p-3.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-xs font-black text-[#00E5FF]">
                    {idx + 1}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-bold text-slate-100 leading-relaxed">
                      {step.title}
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#131A33] border border-white/10 px-2 py-0.5 text-[11px] font-extrabold text-[#00E5FF]">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{step.badge}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Native Android Install Button (when beforeinstallprompt is available) */}
          {platform === 'android' && installPromptEvent && (
            <button
              id="btn-android-install"
              type="button"
              onClick={handleNativeInstall}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#A855F7] py-3.5 text-sm font-black text-white shadow-[0_0_24px_rgba(0,229,255,0.4)] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>{isAr ? 'تثبيت التطبيق الآن' : 'Install App Now'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
