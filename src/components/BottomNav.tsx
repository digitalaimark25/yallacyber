import { CalendarCheck, Compass, Ticket } from 'lucide-react';
import { getCopy } from '../data/translations';
import type { ActiveTab, Language } from '../types';

interface BottomNavProps {
  lang: Language;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  activeBookingsCount: number;
  portalUnreadCount: number;
}

export function BottomNav({
  lang,
  activeTab,
  onSelectTab,
  activeBookingsCount,
  portalUnreadCount,
}: BottomNavProps) {
  const t = getCopy(lang);

  const tabs: {
    id: ActiveTab;
    label: string;
    icon: typeof Compass;
    badge?: number;
    accent: 'cyan' | 'purple';
  }[] = [
    {
      id: 'explore',
      label: t.navExplore,
      icon: Compass,
      accent: 'cyan',
    },
    {
      id: 'bookings',
      label: t.navBookings,
      icon: Ticket,
      badge: activeBookingsCount,
      accent: 'cyan',
    },
    {
      id: 'portal',
      label: t.navPortal,
      icon: CalendarCheck,
      badge: portalUnreadCount,
      accent: 'purple',
    },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 h-[58px] px-4 py-1 flex items-center justify-around bg-[#0B0F1E]/95 backdrop-blur-md border-t border-white/10"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        const activeColor =
          tab.accent === 'purple' ? 'text-[#A855F7]' : 'text-[#00E5FF]';

        return (
          <button
            key={tab.id}
            id={`bottom-tab-${tab.id}`}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex flex-1 flex-col items-center justify-center gap-1 h-full transition-all cursor-pointer ${
              isActive ? activeColor : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className="relative">
              <Icon
                className={`h-5 w-5 ${isActive ? 'scale-110' : ''} transition-transform`}
              />
              {tab.badge !== undefined && tab.badge > 0 && (
                <span
                  className={`absolute -top-1.5 -end-2.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-black ${
                    tab.accent === 'purple'
                      ? 'bg-[#A855F7] text-white'
                      : 'bg-[#00E5FF] text-[#0B0F1E]'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </div>
            <span className="text-[11px] font-extrabold leading-none">
              {tab.label}
            </span>
            {isActive && (
              <span
                className={`h-0.5 w-6 rounded-full ${
                  tab.accent === 'purple' ? 'bg-[#A855F7]' : 'bg-[#00E5FF]'
                }`}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
