export interface Workout {
  id: string;
  title: string;
  category: 'cardio' | 'strength' | 'yoga' | 'hiit' | 'recovery';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  calories: number;
  rating: number;
  reviewCount: number;
  image: string;
  exercises: Exercise[];
  isFavorite?: boolean;
  completedDate?: string;
}

export interface Exercise {
  id: string;
  name: string;
  reps: string;
  sets: number;
  duration?: number;
  restSeconds: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  color: string;
}

export interface PersonalRecord {
  id: string;
  exercise: string;
  value: string;
  date: string;
  isNew: boolean;
}

export interface UserGoal {
  id: string;
  title: string;
  target: string;
  current: string;
  progress: number;
}

export interface WeeklyActivity {
  day: string;
  workouts: number;
  calories: number;
}

export interface UserProfile {
  name: string;
  avatar: string;
  memberSince: string;
  height: string;
  weight: string;
  age: number;
  goals: UserGoal[];
}

export type Screen = 'login' | 'dashboard' | 'workouts' | 'activeWorkout' | 'progress' | 'profile';
