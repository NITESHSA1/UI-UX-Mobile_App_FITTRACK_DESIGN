import { useState } from 'react';
import { Pencil, Clock, Bell, Smartphone, HelpCircle, Settings, ChevronRight, Ruler, Weight, UserCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { userProfile } from '@/data/workouts';

interface ProfileScreenProps {
  onLogout: () => void;
}

const menuItems = [
  { icon: Clock, label: 'Workout History', badge: null },
  { icon: Bell, label: 'Notifications', badge: null, toggle: true },
  { icon: Smartphone, label: 'Connected Apps', badge: null },
  { icon: HelpCircle, label: 'Help & Support', badge: null },
  { icon: Settings, label: 'Settings', badge: null },
];

export default function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center">
          <h1 className="text-xl font-bold text-[#0F172A]">Profile</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        {/* Profile Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2E8F0] text-center"
        >
          <div className="relative inline-block mb-3">
            <img 
              src={userProfile.avatar} 
              alt={userProfile.name}
              className="w-20 h-20 rounded-full object-cover border-3 border-[#14B8A6]"
            />
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-[#F0FDFA] border-2 border-white flex items-center justify-center shadow-sm hover:bg-[#ccfbf1] transition-colors">
              <Pencil size={12} className="text-[#14B8A6]" />
            </button>
          </div>
          <h2 className="text-xl font-bold text-[#0F172A]">{userProfile.name}</h2>
          <p className="text-sm text-[#94A3B8] mt-0.5">Member since {userProfile.memberSince}</p>
        </motion.div>

        {/* Body Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-3 gap-3"
        >
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] text-center">
            <div className="w-9 h-9 rounded-lg bg-[#F0FDFA] flex items-center justify-center mx-auto mb-2">
              <Ruler size={18} className="text-[#14B8A6]" />
            </div>
            <p className="text-sm font-bold text-[#0F172A]">{userProfile.height}</p>
            <p className="text-[10px] text-[#94A3B8] font-medium">Height</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] text-center">
            <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] flex items-center justify-center mx-auto mb-2">
              <Weight size={18} className="text-[#F97316]" />
            </div>
            <p className="text-sm font-bold text-[#0F172A]">{userProfile.weight}</p>
            <p className="text-[10px] text-[#94A3B8] font-medium">Weight</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] text-center">
            <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] flex items-center justify-center mx-auto mb-2">
              <UserCircle size={18} className="text-[#A78BFA]" />
            </div>
            <p className="text-sm font-bold text-[#0F172A]">{userProfile.age}</p>
            <p className="text-[10px] text-[#94A3B8] font-medium">Age</p>
          </div>
        </motion.div>

        {/* Goals Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-[#E2E8F0]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#0F172A]">My Goals</h3>
            <button className="text-sm text-[#14B8A6] font-medium hover:underline">Edit</button>
          </div>
          <div className="space-y-4">
            {userProfile.goals.map((goal, i) => (
              <motion.div 
                key={goal.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[#0F172A]">{goal.title}</span>
                  <span className="text-xs text-[#64748B] font-medium">{goal.current}</span>
                </div>
                <div className="w-full bg-[#F1F5F9] rounded-full h-2.5">
                  <motion.div 
                    className="h-2.5 rounded-full"
                    style={{ 
                      background: i === 0 ? 'linear-gradient(135deg, #14B8A6, #0D9488)' : 
                                  i === 1 ? 'linear-gradient(135deg, #34D399, #10B981)' :
                                  'linear-gradient(135deg, #A78BFA, #8B5CF6)'
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.progress}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-xs text-[#94A3B8] mt-1">Target: {goal.target}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Menu List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl shadow-sm border border-[#E2E8F0] overflow-hidden"
        >
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.03 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-4 w-full px-5 py-4 text-left transition-colors hover:bg-[#F8FAFC] ${
                  i < menuItems.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] flex items-center justify-center">
                  <Icon size={20} className="text-[#14B8A6]" />
                </div>
                <span className="flex-1 text-sm font-medium text-[#0F172A]">{item.label}</span>
                {item.toggle ? (
                  <button 
                    onClick={(e) => { e.stopPropagation(); setNotificationsEnabled(!notificationsEnabled); }}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      notificationsEnabled ? 'bg-[#14B8A6]' : 'bg-[#E2E8F0]'
                    }`}
                  >
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                      notificationsEnabled ? 'translate-x-5' : 'translate-x-0.5'
                    }`} />
                  </button>
                ) : (
                  <ChevronRight size={18} className="text-[#94A3B8]" />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Logout */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center pb-6"
        >
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="text-sm text-[#FB7185] font-medium hover:underline py-2"
          >
            Log Out
          </button>
        </motion.div>
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 w-full max-w-sm"
            >
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">Log Out?</h3>
              <p className="text-sm text-[#64748B] mb-6">Are you sure you want to log out? Your data will be saved.</p>
              <div className="space-y-2.5">
                <button 
                  onClick={onLogout}
                  className="w-full h-12 bg-[#FFF1F2] text-[#FB7185] font-semibold rounded-xl hover:bg-[#fee2e2] transition-colors"
                >
                  Log Out
                </button>
                <button 
                  onClick={() => setShowLogoutConfirm(false)}
                  className="w-full h-12 bg-[#F8FAFC] text-[#0F172A] font-medium rounded-xl border border-[#E2E8F0]"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
