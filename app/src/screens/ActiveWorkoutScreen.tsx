import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, Play, Pause, SkipBack, SkipForward, HelpCircle, X, Settings, Check, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Workout } from '@/types';

interface ActiveWorkoutScreenProps {
  workout: Workout;
  onComplete: () => void;
  onExit: () => void;
}

export default function ActiveWorkoutScreen({ workout, onComplete, onExit }: ActiveWorkoutScreenProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [showCompleteSlider, setShowCompleteSlider] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentExercise = workout.exercises[currentExerciseIndex];
  const totalExercises = workout.exercises.length;
  const progress = ((currentExerciseIndex + (secondsElapsed > 0 ? 1 : 0)) / totalExercises) * 100;

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying]);

  const handleNext = useCallback(() => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setSecondsElapsed(0);
      setIsPlaying(false);
      setShowCompleteSlider(false);
    } else {
      setShowCompleteSlider(true);
    }
  }, [currentExerciseIndex, totalExercises]);

  const handlePrev = useCallback(() => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      setSecondsElapsed(0);
      setIsPlaying(false);
      setShowCompleteSlider(false);
    }
  }, [currentExerciseIndex]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setSliderValue(val);
    if (val >= 95) {
      setIsComplete(true);
      setTimeout(() => onComplete(), 800);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col relative">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 h-14 shrink-0">
        <button 
          onClick={() => setShowExitConfirm(true)}
          className="flex items-center gap-1 text-[#FB7185] hover:text-[#FB7185]/80 transition-colors"
        >
          <ChevronLeft size={20} />
          <span className="text-sm font-medium">Exit</span>
        </button>
        <h2 className="text-sm font-semibold text-white/90 truncate max-w-[200px]">{workout.title}</h2>
        <button className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
          <Settings size={16} className="text-white/70" />
        </button>
      </div>

      {/* Exercise Progress */}
      <div className="px-4 pb-2 shrink-0">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-white/50 font-medium">
            Exercise {currentExerciseIndex + 1} of {totalExercises}
          </span>
          <span className="text-xs text-white/50 font-medium">{Math.round(progress)}% complete</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <motion.div 
            className="bg-[#14B8A6] h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Exercise Demo (Expandable) */}
      <div className="px-4 shrink-0">
        <button 
          onClick={() => setShowDemo(!showDemo)}
          className="flex items-center gap-2 text-xs text-[#14B8A6] hover:text-[#5EEAD4] transition-colors py-2"
        >
          <HelpCircle size={14} />
          {showDemo ? 'Hide form guide' : 'How to do this?'}
        </button>
        <AnimatePresence>
          {showDemo && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="bg-white/5 rounded-xl p-4 mb-2">
                <div className="w-full h-32 bg-gradient-to-br from-[#14B8A6]/20 to-[#A78BFA]/20 rounded-lg flex items-center justify-center mb-3">
                  <span className="text-white/40 text-sm">Exercise demonstration video</span>
                </div>
                <ul className="space-y-1.5 text-xs text-white/70">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-1.5 shrink-0" />
                    Keep your core engaged throughout the movement
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-1.5 shrink-0" />
                    Breathe out during the exertion phase
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-1.5 shrink-0" />
                    Maintain proper form over speed
                  </li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Timer Circle */}
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="relative">
          <svg className="w-52 h-52 sm:w-64 sm:h-64 -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <motion.circle 
              cx="100" cy="100" r="85" fill="none" stroke="#14B8A6" strokeWidth="8" 
              strokeLinecap="round"
              strokeDasharray={`${(secondsElapsed % 60) / 60 * 534} 534`}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span 
              key={secondsElapsed}
              initial={{ opacity: 0.7, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-5xl sm:text-6xl font-bold text-white tabular-nums"
            >
              {formatTime(secondsElapsed)}
            </motion.span>
            <span className="text-xs text-white/40 mt-2">Timer</span>
          </div>
        </div>

        {/* Exercise Info */}
        <motion.div 
          key={currentExerciseIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mt-6"
        >
          <h3 className="text-2xl font-bold text-white">{currentExercise.name}</h3>
          <p className="text-sm text-white/50 mt-1">{currentExercise.reps} x {currentExercise.sets} sets</p>
          
          {/* Set Indicators */}
          <div className="flex items-center justify-center gap-2 mt-3">
            {Array.from({ length: currentExercise.sets }).map((_, i) => (
              <div 
                key={i} 
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === 0 ? 'bg-[#14B8A6]' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="px-4 pb-6 shrink-0">
        {/* Up Next */}
        {currentExerciseIndex < totalExercises - 1 && (
          <div className="flex items-center justify-center gap-2 mb-4 text-xs text-white/40">
            <span>Up Next:</span>
            <span className="text-white/60 font-medium">{workout.exercises[currentExerciseIndex + 1].name}</span>
          </div>
        )}

        {/* Navigation Controls */}
        {!showCompleteSlider ? (
          <div className="flex items-center justify-center gap-6">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              disabled={currentExerciseIndex === 0}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-30"
            >
              <SkipBack size={20} className="text-white" />
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center shadow-glow"
            >
              {isPlaying ? (
                <Pause size={28} className="text-white" />
              ) : (
                <Play size={28} className="text-white ml-1" />
              )}
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <SkipForward size={20} className="text-white" />
            </motion.button>
          </div>
        ) : (
          /* Slide to Complete */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="relative bg-white/10 rounded-full h-14 px-1.5 flex items-center overflow-hidden">
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <motion.div 
                className="h-11 rounded-full gradient-primary flex items-center justify-center shadow-glow"
                animate={{ width: isComplete ? '100%' : `${Math.max(sliderValue, 12)}%` }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-2 px-4">
                  {isComplete ? (
                    <>
                      <Check size={18} className="text-white" />
                      <span className="text-white font-semibold text-sm">Completed!</span>
                    </>
                  ) : (
                    <>
                      <ChevronRight size={18} className="text-white" />
                      <span className="text-white font-semibold text-sm whitespace-nowrap">Slide to finish</span>
                    </>
                  )}
                </div>
              </motion.div>
              {!isComplete && sliderValue < 15 && (
                <span className="absolute right-6 text-xs text-white/30">Slide</span>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Exit Confirmation Modal */}
      <AnimatePresence>
        {showExitConfirm && (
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
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#0F172A]">End Workout?</h3>
                <button onClick={() => setShowExitConfirm(false)} className="w-8 h-8 rounded-lg bg-[#F8FAFC] flex items-center justify-center">
                  <X size={16} className="text-[#64748B]" />
                </button>
              </div>
              <p className="text-sm text-[#64748B] mb-6">Your progress will be saved. You can resume this workout later from your dashboard.</p>
              <div className="space-y-2.5">
                <button 
                  onClick={() => { setShowExitConfirm(false); onExit(); }}
                  className="w-full h-12 gradient-primary text-white font-semibold rounded-xl"
                >
                  Save & Exit
                </button>
                <button 
                  onClick={() => setShowExitConfirm(false)}
                  className="w-full h-12 bg-[#F8FAFC] text-[#0F172A] font-medium rounded-xl border border-[#E2E8F0]"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => { setShowExitConfirm(false); onExit(); }}
                  className="w-full h-12 text-[#FB7185] font-medium text-sm"
                >
                  Discard Progress
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Celebration */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 pointer-events-none"
          >
            <div className="absolute inset-0 bg-[#34D399]/20" />
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 1, 
                  x: '50%', 
                  y: '50%',
                  scale: 0 
                }}
                animate={{ 
                  opacity: 0, 
                  x: `${50 + (Math.random() - 0.5) * 80}%`, 
                  y: `${50 + (Math.random() - 0.5) * 80}%`,
                  scale: Math.random() * 1.5 + 0.5,
                  rotate: Math.random() * 360
                }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="absolute w-3 h-3 rounded-full"
                style={{ 
                  backgroundColor: ['#14B8A6', '#34D399', '#F97316', '#A78BFA', '#5EEAD4'][i % 5]
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
