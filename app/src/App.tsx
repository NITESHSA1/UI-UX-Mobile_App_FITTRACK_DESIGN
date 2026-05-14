import { useState, useCallback } from 'react';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import WorkoutCatalogScreen from './screens/WorkoutCatalogScreen';
import ActiveWorkoutScreen from './screens/ActiveWorkoutScreen';
import ProgressScreen from './screens/ProgressScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import SidebarNav from './components/SidebarNav';
import type { Workout, Screen } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [previousScreen, setPreviousScreen] = useState<Screen>('dashboard');
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isGuest, setIsGuest] = useState(false);

  const handleNavigate = useCallback((screen: Screen) => {
    if (screen !== 'activeWorkout') {
      setPreviousScreen(screen);
    }
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLogin = useCallback((asGuest = false) => {
    setIsAuthenticated(true);
    setIsGuest(asGuest);
    setCurrentScreen('dashboard');
  }, []);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setIsGuest(false);
    setCurrentScreen('login');
  }, []);

  const handleStartWorkout = useCallback((workout: Workout) => {
    setActiveWorkout(workout);
    setCurrentScreen('activeWorkout');
  }, []);

  const handleWorkoutComplete = useCallback(() => {
    setActiveWorkout(null);
    setCurrentScreen('progress');
  }, []);

  const handleExitWorkout = useCallback(() => {
    setActiveWorkout(null);
    setCurrentScreen(previousScreen);
  }, [previousScreen]);

  if (!isAuthenticated && !isGuest && currentScreen === 'login') {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const showNav = currentScreen !== 'activeWorkout' && currentScreen !== 'login';

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      {showNav && (
        <div className="hidden lg:block">
          <SidebarNav 
            currentScreen={currentScreen} 
            onNavigate={handleNavigate} 
          />
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${showNav ? 'lg:ml-60' : ''} ${showNav ? 'pb-20 lg:pb-0' : ''}`}>
        {currentScreen === 'dashboard' && (
          <DashboardScreen 
            onNavigate={handleNavigate} 
            onStartWorkout={handleStartWorkout}
          />
        )}
        {currentScreen === 'workouts' && (
          <WorkoutCatalogScreen 
            onStartWorkout={handleStartWorkout}
          />
        )}
        {currentScreen === 'activeWorkout' && activeWorkout && (
          <ActiveWorkoutScreen
            workout={activeWorkout}
            onComplete={handleWorkoutComplete}
            onExit={handleExitWorkout}
          />
        )}
        {currentScreen === 'progress' && (
          <ProgressScreen />
        )}
        {currentScreen === 'profile' && (
          <ProfileScreen onLogout={handleLogout} />
        )}
      </main>

      {/* Mobile Bottom Nav */}
      {showNav && (
        <div className="lg:hidden">
          <BottomNav 
            currentScreen={currentScreen} 
            onNavigate={handleNavigate} 
          />
        </div>
      )}
    </div>
  );
}
