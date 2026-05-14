import { Bell, Play, Footprints, Flame, Timer, ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { workouts, weeklyActivity, userProfile } from '@/data/workouts';
import type { Workout, Screen } from '@/types';

interface DashboardScreenProps {
  onNavigate: (screen: Screen) => void;
  onStartWorkout: (workout: Workout) => void;
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function DashboardScreen({ onNavigate, onStartWorkout }: DashboardScreenProps) {
  const recommendedWorkouts = workouts.slice(0, 3);
  const lastWorkout = workouts.find(w => w.completedDate === 'Yesterday');
  const todaySteps = 8432;
  const todayCalories = 342;
  const activeMinutes = 45;
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#0F172A]">Good morning, {userProfile.name.split(' ')[0]}!</h1>
            <p className="text-xs text-[#64748B] hidden sm:block">Let's crush your goals today</p>
          </div>
          <button className="relative w-10 h-10 rounded-xl bg-[#F8FAFC] flex items-center justify-center hover:bg-[#F1F5F9] transition-colors">
            <Bell size={20} className="text-[#64748B]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FB7185] rounded-full" />
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Daily Stats */}
        <motion.div 
          variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.4 }}
          className="grid grid-cols-3 gap-3"
        >
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
                <Footprints size={16} className="text-[#14B8A6]" />
              </div>
              <span className="text-xs text-[#64748B] font-medium">Steps</span>
            </div>
            <p className="text-2xl font-bold text-[#0F172A]">{todaySteps.toLocaleString()}</p>
            <p className="text-xs text-[#34D399] font-medium mt-0.5">+12% vs yday</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] flex items-center justify-center">
                <Flame size={16} className="text-[#F97316]" />
              </div>
              <span className="text-xs text-[#64748B] font-medium">Calories</span>
            </div>
            <p className="text-2xl font-bold text-[#0F172A]">{todayCalories}</p>
            <p className="text-xs text-[#34D399] font-medium mt-0.5">On target</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] flex items-center justify-center">
                <Timer size={16} className="text-[#A78BFA]" />
              </div>
              <span className="text-xs text-[#64748B] font-medium">Active</span>
            </div>
            <p className="text-2xl font-bold text-[#0F172A]">{activeMinutes}<span className="text-sm font-normal text-[#94A3B8]">m</span></p>
            <p className="text-xs text-[#94A3B8] font-medium mt-0.5">Goal: 60m</p>
          </div>
        </motion.div>

        {/* Continue Workout */}
        {lastWorkout && (
          <motion.div 
            variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.4, delay: 0.05 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0]"
          >
            <div className="flex items-center gap-4">
              <img src={lastWorkout.image} alt="" className="w-16 h-16 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#94A3B8] font-medium mb-0.5">Continue Where You Left Off</p>
                <h3 className="text-base font-semibold text-[#0F172A] truncate">{lastWorkout.title}</h3>
                <div className="w-full bg-[#F1F5F9] rounded-full h-1.5 mt-2">
                  <div className="bg-[#14B8A6] h-1.5 rounded-full" style={{ width: '50%' }} />
                </div>
                <p className="text-xs text-[#94A3B8] mt-1">2 of 4 exercises completed</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onStartWorkout(lastWorkout)}
                className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow shrink-0"
              >
                <Play size={18} className="text-white ml-0.5" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Quick Start */}
        <motion.div 
          variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.4, delay: 0.1 }}
        >
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => onStartWorkout(workouts[0])}
            className="w-full h-16 gradient-primary rounded-2xl flex items-center justify-center gap-3 text-white font-semibold text-lg shadow-glow hover:shadow-lg transition-shadow"
          >
            <Play size={22} className="fill-white" />
            Start New Workout
          </motion.button>
        </motion.div>

        {/* Weekly Goal */}
        <motion.div 
          variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-[#E2E8F0]"
        >
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 shrink-0">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#F1F5F9" strokeWidth="8" />
                <circle cx="40" cy="40" r="34" fill="none" stroke="#14B8A6" strokeWidth="8" 
                  strokeLinecap="round" strokeDasharray={`${0.65 * 213.6} 213.6`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-[#0F172A]">65%</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#0F172A]">Weekly Goal</h3>
              <p className="text-sm text-[#64748B]">3 of 5 workouts completed</p>
              <p className="text-sm text-[#34D399] font-medium mt-1">2 more to reach your goal!</p>
            </div>
          </div>
        </motion.div>

        {/* Recommended Workouts */}
        <motion.div
          variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-[#0F172A]">Recommended For You</h2>
            <button 
              onClick={() => onNavigate('workouts')}
              className="text-sm text-[#14B8A6] font-medium flex items-center gap-0.5 hover:underline"
            >
              See All <ChevronRight size={16} />
            </button>
          </div>
          <div className="space-y-3">
            {recommendedWorkouts.map((workout, i) => (
              <motion.div
                key={workout.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onStartWorkout(workout)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E2E8F0] cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-stretch">
                  <div className="w-28 sm:w-36 shrink-0 overflow-hidden">
                    <img src={workout.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                        workout.difficulty === 'beginner' ? 'bg-[#ECFDF5] text-[#059669]' :
                        workout.difficulty === 'intermediate' ? 'bg-[#FEF3C7] text-[#D97706]' :
                        'bg-[#FFF1F2] text-[#E11D48]'
                      }`}>
                        {workout.difficulty}
                      </span>
                      <span className="text-[10px] text-[#94A3B8] font-medium">{workout.duration} min</span>
                    </div>
                    <h3 className="text-base font-semibold text-[#0F172A] mb-1">{workout.title}</h3>
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-[#F97316] fill-[#F97316]" />
                      <span className="text-xs text-[#64748B] font-medium">{workout.rating}</span>
                      <span className="text-xs text-[#94A3B8]">({workout.reviewCount})</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Activity Chart */}
        <motion.div 
          variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-[#E2E8F0]"
        >
          <h2 className="text-xl font-bold text-[#0F172A] mb-4">This Week</h2>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#14B8A6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(15,23,42,0.08)' }}
                  labelStyle={{ color: '#64748B', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="calories" 
                  stroke="#14B8A6" 
                  strokeWidth={2.5}
                  fill="url(#colorCalories)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-2 px-2">
            {weeklyActivity.map((d) => (
              <span key={d.day} className="text-xs text-[#94A3B8]">{d.day}</span>
            ))}
          </div>
        </motion.div>

        {/* Bottom Spacing */}
        <div className="h-6" />
      </div>
    </div>
  );
}
