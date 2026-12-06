export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center select-none" dir="ltr">
      <img
        src="/yalla-cyber-logo.png"
        alt="Yalla Cyber | يلا سايبر"
        className={
          compact
            ? 'h-11 sm:h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(0,229,255,0.28)]'
            : 'h-14 sm:h-16 w-auto object-contain drop-shadow-[0_0_12px_rgba(0,229,255,0.32)]'
        }
        draggable={false}
      />
    </div>
  );
}
