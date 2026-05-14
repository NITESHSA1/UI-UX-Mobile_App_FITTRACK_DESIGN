import { Home, Dumbbell, TrendingUp, User } from 'lucide-react';
import type { Screen } from '@/types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const navItems = [
  { screen: 'dashboard' as Screen, label: 'Home', icon: Home },
  { screen: 'workouts' as Screen, label: 'Workouts', icon: Dumbbell },
  { screen: 'progress' as Screen, label: 'Progress', icon: TrendingUp },
  { screen: 'profile' as Screen, label: 'Profile', icon: User },
];

export default function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] h-16">
      <div className="flex items-center justify-around h-full max-w-lg mx-auto px-4">
        {navItems.map((item) => {
          const isActive = currentScreen === item.screen;
          const Icon = item.icon;
          return (
            <button
              key={item.screen}
              onClick={() => onNavigate(item.screen)}
              className={`flex flex-col items-center justify-center gap-0.5 w-16 h-full transition-all duration-200 ${
                isActive ? 'text-[#14B8A6]' : 'text-[#64748B]'
              }`}
            >
              <div className="relative">
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 1.5}
                  className="transition-all duration-200"
                />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#14B8A6]" />
                )}
              </div>
              <span className={`text-[11px] ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
