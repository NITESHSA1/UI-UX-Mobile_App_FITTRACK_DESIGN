import { useState, useMemo } from 'react';
import { Search, Star, Clock, ChevronRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { workouts } from '@/data/workouts';
import type { Workout } from '@/types';

interface WorkoutCatalogScreenProps {
  onStartWorkout: (workout: Workout) => void;
}

const categories = ['All', 'Cardio', 'Strength', 'Yoga', 'HIIT', 'Recovery'];
const difficulties = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

export default function WorkoutCatalogScreen({ onStartWorkout }: WorkoutCatalogScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDifficulty, setActiveDifficulty] = useState('All Levels');
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['1', '2']));

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredWorkouts = useMemo(() => {
    return workouts.filter(w => {
      const matchesSearch = !searchQuery || w.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || w.category.toLowerCase() === activeCategory.toLowerCase();
      const matchesDifficulty = activeDifficulty === 'All Levels' || w.difficulty === activeDifficulty.toLowerCase();
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [searchQuery, activeCategory, activeDifficulty]);

  const favoriteWorkouts = useMemo(() => workouts.filter(w => favorites.has(w.id)), [favorites]);
  const recentWorkouts = useMemo(() => workouts.filter(w => w.completedDate).slice(0, 3), []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <h1 className="text-xl font-bold text-[#0F172A] mb-3">Workouts</h1>
          
          {/* Search */}
          <div className="relative flex items-center bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-xl focus-within:border-[#14B8A6] focus-within:shadow-glow transition-all">
            <Search size={20} className="absolute left-4 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search workouts, exercises..."
              className="w-full h-12 pl-12 pr-4 bg-transparent text-[#0F172A] placeholder-[#94A3B8] outline-none text-base"
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat 
                    ? 'bg-[#F0FDFA] text-[#14B8A6] font-semibold' 
                    : 'bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Difficulty Filters */}
          <div className="flex gap-2 mt-2 pb-1 overflow-x-auto">
            {difficulties.map(diff => (
              <button
                key={diff}
                onClick={() => setActiveDifficulty(diff)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeDifficulty === diff 
                    ? 'bg-[#F0FDFA] text-[#14B8A6] font-semibold' 
                    : 'bg-[#F8FAFC] text-[#94A3B8] hover:bg-[#F1F5F9]'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-4 space-y-6">
        {/* Favorites Section */}
        <AnimatePresence>
          {favoriteWorkouts.length > 0 && !searchQuery && activeCategory === 'All' && activeDifficulty === 'All Levels' && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="text-lg font-bold text-[#0F172A] mb-3">Your Favorites</h2>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {favoriteWorkouts.map(workout => (
                  <motion.div
                    key={workout.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onStartWorkout(workout)}
                    className="min-w-[200px] bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E2E8F0] cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-24 overflow-hidden">
                      <img src={workout.image} alt="" className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2">
                        <Heart size={16} className="text-[#F97316] fill-[#F97316]" />
                      </div>
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold text-[#0F172A] truncate">{workout.title}</h3>
                      <p className="text-xs text-[#94A3B8] mt-0.5">{workout.duration} min</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Recently Completed */}
        <AnimatePresence>
          {recentWorkouts.length > 0 && !searchQuery && activeCategory === 'All' && activeDifficulty === 'All Levels' && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="text-lg font-bold text-[#0F172A] mb-3">Recently Done</h2>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {recentWorkouts.map(workout => (
                  <motion.div
                    key={workout.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onStartWorkout(workout)}
                    className="min-w-[200px] bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E2E8F0] cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-24 overflow-hidden">
                      <img src={workout.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold text-[#0F172A] truncate">{workout.title}</h3>
                      <p className="text-xs text-[#94A3B8] mt-0.5">{workout.completedDate}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* All Workouts */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-[#0F172A]">All Workouts</h2>
            <span className="text-sm text-[#94A3B8] font-medium">{filteredWorkouts.length} workouts</span>
          </div>
          
          <AnimatePresence mode="wait">
            {filteredWorkouts.length > 0 ? (
              <motion.div 
                key={`${activeCategory}-${activeDifficulty}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {filteredWorkouts.map((workout, i) => (
                  <motion.div
                    key={workout.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E2E8F0] hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={workout.image} 
                        alt="" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 bg-black/60 text-white text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Clock size={12} />
                        {workout.duration}m
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(workout.id); }}
                        className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Heart size={16} className={favorites.has(workout.id) ? 'text-[#F97316] fill-[#F97316]' : 'text-[#64748B]'} />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          workout.difficulty === 'beginner' ? 'bg-[#ECFDF5] text-[#059669]' :
                          workout.difficulty === 'intermediate' ? 'bg-[#FEF3C7] text-[#D97706]' :
                          'bg-[#FFF1F2] text-[#E11D48]'
                        }`}>
                          {workout.difficulty}
                        </span>
                        <span className="text-[10px] text-[#94A3B8] font-medium">{workout.calories} cal</span>
                      </div>
                      <h3 className="text-base font-semibold text-[#0F172A] mb-1">{workout.title}</h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star size={14} className="text-[#F97316] fill-[#F97316]" />
                          <span className="text-xs text-[#64748B] font-medium">{workout.rating}</span>
                          <span className="text-xs text-[#94A3B8]">({workout.reviewCount})</span>
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => onStartWorkout(workout)}
                          className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center"
                        >
                          <ChevronRight size={16} className="text-white" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-12"
              >
                <img src="/images/empty_state.png" alt="" className="w-32 h-32 mb-4 opacity-60" />
                <h3 className="text-lg font-semibold text-[#0F172A] mb-1">No workouts found</h3>
                <p className="text-sm text-[#64748B] mb-4">Try different keywords or filters</p>
                <button 
                  onClick={() => { setSearchQuery(''); setActiveCategory('All'); setActiveDifficulty('All Levels'); }}
                  className="px-4 py-2 rounded-xl bg-[#F0FDFA] text-[#14B8A6] text-sm font-semibold hover:bg-[#ccfbf1] transition-colors"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <div className="h-6" />
      </div>
    </div>
  );
}
