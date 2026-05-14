import { Home, Dumbbell, TrendingUp, User, Activity } from 'lucide-react';
import type { Screen } from '@/types';

interface SidebarNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const navItems = [
  { screen: 'dashboard' as Screen, label: 'Home', icon: Home },
  { screen: 'workouts' as Screen, label: 'Workouts', icon: Dumbbell },
  { screen: 'progress' as Screen, label: 'Progress', icon: TrendingUp },
  { screen: 'profile' as Screen, label: 'Profile', icon: User },
];

export default function SidebarNav({ currentScreen, onNavigate }: SidebarNavProps) {
  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-white border-r border-[#E2E8F0] z-40 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
          <Activity size={20} className="text-white" />
        </div>
        <span className="text-xl font-bold text-[#0F172A]">FitTrack</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = currentScreen === item.screen;
            const Icon = item.icon;
            return (
              <button
                key={item.screen}
                onClick={() => onNavigate(item.screen)}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#F0FDFA] text-[#14B8A6]' 
                    : 'text-[#64748B] hover:bg-[#F8FAFC]'
                }`}
              >
                <Icon 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-[#E2E8F0]">
        <p className="text-xs text-[#94A3B8]">FitTrack v2.0</p>
      </div>
    </aside>
  );
}
