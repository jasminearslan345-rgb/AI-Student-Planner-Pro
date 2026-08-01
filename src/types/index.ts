export type Priority = 'low' | 'medium' | 'high';

export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export type AppTheme = 'violet' | 'cyber' | 'emerald' | 'amber' | 'ocean';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  subject: string;
  deadline: string; // ISO date string or YYYY-MM-DD HH:mm
  priority: Priority;
  estimatedDuration: number; // in minutes
  actualDuration?: number; // in minutes
  status: TaskStatus;
  subtasks: SubTask[];
  createdAt: string;
  completedAt?: string;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  iconName?: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  unlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0 to 100
  category: 'streak' | 'completion' | 'focus' | 'subject' | 'mastery';
}

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  university?: string;
  major?: string;
  avatarUrl?: string;
  streak: number;
  lastActiveDate: string;
  xp: number;
  level: number;
  totalFocusMinutes: number;
  preferences: {
    darkMode: boolean;
    soundEnabled: boolean;
    theme: AppTheme;
    pomodoroDuration: number; // minutes
    shortBreakDuration: number; // minutes
    longBreakDuration: number; // minutes
  };
}

export interface AIRecommendation {
  id: string;
  type: 'priority' | 'break' | 'schedule' | 'technique';
  title: string;
  reason: string;
  actionableStep: string;
  suggestedTaskId?: string;
  priority: 'high' | 'medium' | 'low';
}

export interface StudySession {
  id: string;
  taskId?: string;
  subject: string;
  durationMinutes: number;
  timestamp: string;
  notes?: string;
}

export interface MotivationalQuote {
  quote: string;
  author: string;
  category: string;
}

export type ActiveTab = 
  | 'landing' 
  | 'dashboard' 
  | 'tasks' 
  | 'analytics' 
  | 'ai-assistant' 
  | 'calendar' 
  | 'gamification' 
  | 'pomodoro'
  | 'admin';

