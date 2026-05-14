import type { Workout, Achievement, PersonalRecord, WeeklyActivity, UserProfile } from '@/types';

export const workouts: Workout[] = [
  {
    id: '1',
    title: 'Full Body HIIT Blast',
    category: 'hiit',
    difficulty: 'intermediate',
    duration: 30,
    calories: 320,
    rating: 4.8,
    reviewCount: 234,
    image: '/images/workout_hiit.jpg',
    isFavorite: true,
    completedDate: '2 days ago',
    exercises: [
      { id: 'e1', name: 'Jumping Jacks', reps: '30 seconds', sets: 3, restSeconds: 15 },
      { id: 'e2', name: 'Burpees', reps: '12 reps', sets: 3, restSeconds: 20 },
      { id: 'e3', name: 'Mountain Climbers', reps: '20 reps', sets: 3, restSeconds: 15 },
      { id: 'e4', name: 'Squat Jumps', reps: '15 reps', sets: 3, restSeconds: 20 },
      { id: 'e5', name: 'Push-ups', reps: '12 reps', sets: 3, restSeconds: 15 },
    ],
  },
  {
    id: '2',
    title: 'Morning Yoga Flow',
    category: 'yoga',
    difficulty: 'beginner',
    duration: 25,
    calories: 150,
    rating: 4.9,
    reviewCount: 512,
    image: '/images/workout_yoga.jpg',
    isFavorite: true,
    completedDate: 'Yesterday',
    exercises: [
      { id: 'e1', name: 'Sun Salutation', reps: '5 rounds', sets: 1, restSeconds: 10 },
      { id: 'e2', name: 'Warrior Sequence', reps: '30 seconds each', sets: 2, restSeconds: 10 },
      { id: 'e3', name: 'Tree Pose', reps: '30 seconds', sets: 2, restSeconds: 5 },
      { id: 'e4', name: 'Downward Dog', reps: '45 seconds', sets: 2, restSeconds: 10 },
    ],
  },
  {
    id: '3',
    title: 'Core Crusher',
    category: 'strength',
    difficulty: 'intermediate',
    duration: 20,
    calories: 180,
    rating: 4.6,
    reviewCount: 189,
    image: '/images/workout_core.jpg',
    exercises: [
      { id: 'e1', name: 'Plank Hold', reps: '45 seconds', sets: 3, restSeconds: 15 },
      { id: 'e2', name: 'Russian Twists', reps: '20 reps', sets: 3, restSeconds: 15 },
      { id: 'e3', name: 'Bicycle Crunches', reps: '20 reps', sets: 3, restSeconds: 15 },
      { id: 'e4', name: 'Leg Raises', reps: '12 reps', sets: 3, restSeconds: 15 },
    ],
  },
  {
    id: '4',
    title: 'Upper Body Strength',
    category: 'strength',
    difficulty: 'advanced',
    duration: 40,
    calories: 280,
    rating: 4.7,
    reviewCount: 156,
    image: '/images/workout_strength.jpg',
    exercises: [
      { id: 'e1', name: 'Dumbbell Press', reps: '10 reps', sets: 4, restSeconds: 30 },
      { id: 'e2', name: 'Bent Over Rows', reps: '12 reps', sets: 4, restSeconds: 30 },
      { id: 'e3', name: 'Shoulder Press', reps: '10 reps', sets: 3, restSeconds: 25 },
      { id: 'e4', name: 'Bicep Curls', reps: '12 reps', sets: 3, restSeconds: 20 },
      { id: 'e5', name: 'Tricep Dips', reps: '12 reps', sets: 3, restSeconds: 20 },
    ],
  },
  {
    id: '5',
    title: 'Cardio Burn',
    category: 'cardio',
    difficulty: 'beginner',
    duration: 35,
    calories: 350,
    rating: 4.5,
    reviewCount: 298,
    image: '/images/workout_cardio.jpg',
    exercises: [
      { id: 'e1', name: 'High Knees', reps: '30 seconds', sets: 4, restSeconds: 15 },
      { id: 'e2', name: 'Butt Kicks', reps: '30 seconds', sets: 4, restSeconds: 15 },
      { id: 'e3', name: 'Side Shuffles', reps: '30 seconds', sets: 3, restSeconds: 15 },
      { id: 'e4', name: 'Jump Rope', reps: '45 seconds', sets: 3, restSeconds: 20 },
    ],
  },
  {
    id: '6',
    title: 'Recovery & Stretch',
    category: 'recovery',
    difficulty: 'beginner',
    duration: 20,
    calories: 80,
    rating: 4.9,
    reviewCount: 423,
    image: '/images/workout_recovery.jpg',
    exercises: [
      { id: 'e1', name: 'Neck Stretches', reps: '30 seconds', sets: 1, restSeconds: 5 },
      { id: 'e2', name: 'Hamstring Stretch', reps: '30 seconds each', sets: 1, restSeconds: 5 },
      { id: 'e3', name: 'Hip Flexor Stretch', reps: '30 seconds each', sets: 1, restSeconds: 5 },
      { id: 'e4', name: 'Child\'s Pose', reps: '45 seconds', sets: 1, restSeconds: 5 },
      { id: 'e5', name: 'Savasana', reps: '3 minutes', sets: 1, restSeconds: 0 },
    ],
  },
];

export const achievements: Achievement[] = [
  { id: 'a1', title: 'First Workout', description: 'Complete your first workout', icon: 'trophy', unlocked: true, unlockedDate: 'Jan 15, 2026', color: '#F97316' },
  { id: 'a2', title: '7-Day Streak', description: 'Work out 7 days in a row', icon: 'flame', unlocked: true, unlockedDate: 'Feb 3, 2026', color: '#F97316' },
  { id: 'a3', title: 'Century Club', description: 'Complete 100 workouts', icon: 'star', unlocked: true, unlockedDate: 'Mar 20, 2026', color: '#14B8A6' },
  { id: 'a4', title: 'Early Bird', description: '5 morning workouts', icon: 'sunrise', unlocked: true, unlockedDate: 'Apr 1, 2026', color: '#F97316' },
  { id: 'a5', title: 'Yoga Master', description: 'Complete 20 yoga sessions', icon: 'heart', unlocked: false, color: '#A78BFA' },
  { id: 'a6', title: 'Iron Lifter', description: 'Complete 50 strength workouts', icon: 'dumbbell', unlocked: false, color: '#14B8A6' },
  { id: 'a7', title: 'Marathoner', description: '1000 total minutes of cardio', icon: 'zap', unlocked: false, color: '#34D399' },
  { id: 'a8', title: 'Consistency King', description: '30-day streak', icon: 'crown', unlocked: false, color: '#F97316' },
];

export const personalRecords: PersonalRecord[] = [
  { id: 'pr1', exercise: 'Plank Hold', value: '3:45', date: 'May 10, 2026', isNew: true },
  { id: 'pr2', exercise: 'Push-ups (1 min)', value: '42 reps', date: 'May 8, 2026', isNew: false },
  { id: 'pr3', exercise: 'Squats', value: '25 reps', date: 'May 5, 2026', isNew: false },
  { id: 'pr4', exercise: 'Burpees (1 min)', value: '18 reps', date: 'May 1, 2026', isNew: false },
];

export const weeklyActivity: WeeklyActivity[] = [
  { day: 'Mon', workouts: 1, calories: 320 },
  { day: 'Tue', workouts: 1, calories: 150 },
  { day: 'Wed', workouts: 0, calories: 0 },
  { day: 'Thu', workouts: 1, calories: 280 },
  { day: 'Fri', workouts: 1, calories: 180 },
  { day: 'Sat', workouts: 0, calories: 0 },
  { day: 'Sun', workouts: 1, calories: 350 },
];

export const userProfile: UserProfile = {
  name: 'Sarah Mitchell',
  avatar: '/images/avatar_sarah.jpg',
  memberSince: 'January 2026',
  height: "5'6\"",
  weight: '142 lbs',
  age: 28,
  goals: [
    { id: 'g1', title: 'Lose 15 lbs', target: '15 lbs', current: '9 lbs lost', progress: 60 },
    { id: 'g2', title: 'Workout 3x/week', target: '3 per week', current: '4 this week', progress: 80 },
    { id: 'g3', title: 'Run 5K', target: '5K distance', current: '3.5K best', progress: 30 },
  ],
};

export const weightData = [
  { date: 'Jan', weight: 152 },
  { date: 'Feb', weight: 150 },
  { date: 'Mar', weight: 148 },
  { date: 'Apr', weight: 147 },
  { date: 'May', weight: 145 },
  { date: 'Jun', weight: 143 },
];

export const bodyFatData = [
  { date: 'Jan', value: 28 },
  { date: 'Feb', value: 27 },
  { date: 'Mar', value: 26 },
  { date: 'Apr', value: 25 },
  { date: 'May', value: 24 },
  { date: 'Jun', value: 23 },
];
