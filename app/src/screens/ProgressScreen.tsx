import { useState } from 'react';
import { Trophy, Flame, Calendar, TrendingUp, Lock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { achievements, personalRecords, weightData, bodyFatData } from '@/data/workouts';

const chartTabs = ['Weight', 'Body Fat', 'Muscle', 'Measurements'];
const timeRanges = ['Week', 'Month', 'Year'];

const achievementIcons: Record<string, React.ReactNode> = {
  trophy: <Trophy size={24} />,
  flame: <Flame size={24} />,
  star: <TrendingUp size={24} />,
  sunrise: <Calendar size={24} />,
  heart: <TrendingUp size={24} />,
  dumbbell: <TrendingUp size={24} />,
  zap: <TrendingUp size={24} />,
  crown: <Trophy size={24} />,
};

export default function ProgressScreen() {
  const [activeChartTab, setActiveChartTab] = useState('Weight');
  const [activeTimeRange, setActiveTimeRange] = useState('Month');

  const currentChartData = activeChartTab === 'Weight' ? weightData : bodyFatData;
  const chartColor = activeChartTab === 'Weight' ? '#14B8A6' : '#A78BFA';
  const chartLabel = activeChartTab === 'Weight' ? 'Weight (lbs)' : 'Body Fat %';
  const chartKey = activeChartTab === 'Weight' ? 'weight' : 'value';

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <h1 className="text-xl font-bold text-[#0F172A] mb-3">My Progress</h1>
          
          {/* Time Range */}
          <div className="flex gap-2">
            {timeRanges.map(range => (
              <button
                key={range}
                onClick={() => setActiveTimeRange(range)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeTimeRange === range 
                    ? 'bg-[#14B8A6] text-white' 
                    : 'bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Summary Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-3"
        >
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] text-center">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center mx-auto mb-2">
              <Trophy size={20} className="text-[#14B8A6]" />
            </div>
            <p className="text-3xl font-bold text-[#0F172A]">47</p>
            <p className="text-xs text-[#64748B] font-medium mt-0.5">Total Workouts</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] text-center">
            <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] flex items-center justify-center mx-auto mb-2">
              <Flame size={20} className="text-[#F97316]" />
            </div>
            <p className="text-3xl font-bold text-[#0F172A]">24.5k</p>
            <p className="text-xs text-[#64748B] font-medium mt-0.5">Calories Burned</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] text-center">
            <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center mx-auto mb-2">
              <Calendar size={20} className="text-[#A78BFA]" />
            </div>
            <p className="text-3xl font-bold text-[#0F172A]">38</p>
            <p className="text-xs text-[#64748B] font-medium mt-0.5">Active Days</p>
          </div>
        </motion.div>

        {/* Chart Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-[#E2E8F0]"
        >
          <div className="flex gap-1 p-2 border-b border-[#E2E8F0] overflow-x-auto">
            {chartTabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveChartTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeChartTab === tab 
                    ? 'bg-[#F0FDFA] text-[#14B8A6] font-semibold' 
                    : 'text-[#64748B] hover:bg-[#F8FAFC]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="p-5">
            <h3 className="text-base font-semibold text-[#0F172A] mb-4">{chartLabel} Trend</h3>
            <div className="h-60 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentChartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`chartGrad${activeChartTab}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartColor} stopOpacity={0.2}/>
                      <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#94A3B8' }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#94A3B8' }} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: '1px solid #E2E8F0', 
                      boxShadow: '0 4px 12px rgba(15,23,42,0.08)',
                      fontSize: '13px'
                    }}
                    labelStyle={{ color: '#64748B', fontSize: '12px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey={chartKey} 
                    stroke={chartColor} 
                    strokeWidth={2.5}
                    fill={`url(#chartGrad${activeChartTab})`} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-[#0F172A]">Achievements</h2>
            <button className="text-sm text-[#14B8A6] font-medium flex items-center gap-0.5 hover:underline">
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {achievements.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + i * 0.05 }}
                className={`bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] text-center ${
                  !achievement.unlocked ? 'opacity-60' : ''
                }`}
              >
                <div 
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-br' 
                      : 'bg-[#F8FAFC] text-[#94A3B8]'
                  }`}
                  style={achievement.unlocked ? {
                    background: `linear-gradient(135deg, ${achievement.color}20 0%, ${achievement.color}40 100%)`,
                    color: achievement.color
                  } : {}}
                >
                  {achievement.unlocked ? achievementIcons[achievement.icon] : <Lock size={20} />}
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A] truncate">{achievement.title}</h3>
                <p className="text-xs text-[#94A3B8] mt-0.5 line-clamp-2">{achievement.description}</p>
                {achievement.unlocked && achievement.unlockedDate && (
                  <p className="text-[10px] text-[#34D399] font-medium mt-1">{achievement.unlockedDate}</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Personal Records */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-bold text-[#0F172A] mb-3">Personal Records</h2>
          <div className="space-y-3">
            {personalRecords.map((pr, i) => (
              <motion.div
                key={pr.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center gap-4"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  pr.isNew ? 'bg-[#FFF7ED] text-[#F97316]' : 'bg-[#FEF3C7] text-[#D97706]'
                }`}>
                  <Trophy size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-[#0F172A]">{pr.exercise}</h3>
                  <p className="text-xs text-[#94A3B8]">{pr.date}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-[#0F172A]">{pr.value}</p>
                  {pr.isNew && (
                    <span className="text-[10px] font-semibold bg-[#F0FDFA] text-[#14B8A6] px-2 py-0.5 rounded-full">New!</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="h-6" />
      </div>
    </div>
  );
}
