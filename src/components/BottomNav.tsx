import { useApp } from '@/store';
import type { Screen } from '@/types';
import { Home, MessageSquare, ClipboardList, Library, UserCircle } from '@/components/Icons';

const tabs: { id: string; label: string; icon: typeof Home; screen: Screen }[] = [
  { id: 'home', label: 'Home', icon: Home, screen: 'home' },
  { id: 'chat', label: 'Chat', icon: MessageSquare, screen: 'aiAssistant' },
  { id: 'tests', label: 'Tests', icon: ClipboardList, screen: 'tests' },
  { id: 'wellness', label: 'Wellness', icon: Library, screen: 'wellness' },
  { id: 'profile', label: 'Profile', icon: UserCircle, screen: 'profile' },
];

export function BottomNav() {
  const { activeTab, setActiveTab, navigate, isAuthed } = useApp();
  if (!isAuthed) return null;

  return (
    <div className="sticky bottom-0 left-0 right-0 z-30">
      <div className="mx-auto max-w-[480px] px-3 pb-3 pt-2 bg-gradient-to-t from-white via-white/95 to-transparent">
        <nav className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-float border border-ink-100/70 flex items-center justify-between px-2 py-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  navigate(tab.screen);
                }}
                className="relative flex flex-col items-center justify-center gap-1 flex-1 py-2 rounded-2xl transition"
                aria-label={tab.label}
              >
                {active && <span className="absolute inset-0 bg-primary-50 rounded-2xl -z-0" />}
                <Icon
                  className={`relative z-10 w-5 h-5 transition ${active ? 'text-primary-600' : 'text-ink-400'}`}
                  strokeWidth={active ? 2.6 : 2}
                />
                <span className={`relative z-10 text-[10px] font-semibold ${active ? 'text-primary-700' : 'text-ink-400'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
