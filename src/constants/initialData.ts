import { Task, Subject, Badge, UserProfile, MotivationalQuote } from '../types';

export const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'sub-1', name: 'Mathematics & Calculus', color: '#6C4DF6' },
  { id: 'sub-2', name: 'Computer Science & AI', color: '#3B82F6' },
  { id: 'sub-3', name: 'Physics & Quantum Dynamics', color: '#10B981' },
  { id: 'sub-4', name: 'Organic Chemistry', color: '#F59E0B' },
  { id: 'sub-5', name: 'World History & Literature', color: '#EC4899' },
  { id: 'sub-6', name: 'Data Structures & Algorithms', color: '#8B5CF6' },
  { id: 'sub-7', name: 'Macroeconomics & Finance', color: '#14B8A6' },
  { id: 'sub-8', name: 'Molecular Biology & Genetics', color: '#06B6D4' },
  { id: 'sub-9', name: 'Neuroscience & Psychology', color: '#6366F1' },
  { id: 'sub-10', name: 'Environmental Earth Science', color: '#84CC16' },
  { id: 'sub-11', name: 'Mechanical Engineering', color: '#F97316' },
  { id: 'sub-12', name: 'Architecture & Structural Design', color: '#D946EF' },
];

const getFutureDate = (daysAhead: number, hour = 17) => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

const getPastDate = (daysAgo: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Calculus III Problem Set 4 (Multivariable Integration)',
    description: 'Solve problems 1-12 covering Stokes Theorem, Green Theorem, and triple integrals in cylindrical coordinates.',
    subject: 'Mathematics & Calculus',
    deadline: getFutureDate(0, 22), // Due today evening
    priority: 'high',
    estimatedDuration: 90,
    actualDuration: 0,
    status: 'in_progress',
    subtasks: [
      { id: 'sub-1-1', title: 'Review Chapter 14 theorems & formulas', completed: true },
      { id: 'sub-1-2', title: 'Complete problems 1 to 6 (Stokes Theorem)', completed: true },
      { id: 'sub-1-3', title: 'Complete problems 7 to 12 (Triple Integrals)', completed: false },
      { id: 'sub-1-4', title: 'Verify answers & scan PDF export', completed: false },
    ],
    createdAt: getPastDate(2),
  },
  {
    id: 'task-2',
    title: 'Data Structures: Implement Graph Algorithms (Dijkstra & A*)',
    description: 'Build a clean TypeScript graph search visualizer with priority queues and pathfinding heuristics.',
    subject: 'Data Structures & Algorithms',
    deadline: getFutureDate(1, 18), // Due tomorrow
    priority: 'high',
    estimatedDuration: 120,
    actualDuration: 45,
    status: 'in_progress',
    subtasks: [
      { id: 'sub-2-1', title: 'Set up MinHeap Priority Queue data structure', completed: true },
      { id: 'sub-2-2', title: 'Implement Dijkstra shortest path algorithm', completed: false },
      { id: 'sub-2-3', title: 'Implement A* heuristic search', completed: false },
    ],
    createdAt: getPastDate(3),
  },
  {
    id: 'task-3',
    title: 'Quantum Physics Lab Report: Photoelectric Effect',
    description: 'Analyze spectral wavelength dataset, calculate Planck constant error margin, write 4-page analysis.',
    subject: 'Physics & Quantum Dynamics',
    deadline: getFutureDate(3, 15),
    priority: 'medium',
    estimatedDuration: 75,
    status: 'todo',
    subtasks: [
      { id: 'sub-3-1', title: 'Plot wavelength vs stop voltage in Python/Excel', completed: false },
      { id: 'sub-3-2', title: 'Draft Discussion section and conclusion', completed: false },
    ],
    createdAt: getPastDate(1),
  },
  {
    id: 'task-4',
    title: 'Organic Chemistry: Mechanism Synthesis Review',
    description: 'Practice 15 electrophilic addition and SN1/SN2 substitution reaction mechanisms for midterm exam.',
    subject: 'Organic Chemistry',
    deadline: getFutureDate(4, 20),
    priority: 'medium',
    estimatedDuration: 60,
    status: 'todo',
    subtasks: [
      { id: 'sub-4-1', title: 'Review carbocation stability rules', completed: false },
      { id: 'sub-4-2', title: 'Solve 10 synthesis flashcards', completed: false },
    ],
    createdAt: getPastDate(1),
  },
  {
    id: 'task-5',
    title: 'AI Machine Learning: Neural Network Backprop Essay',
    description: 'Read gradient descent optimization paper and write 500-word overview on Adam vs RMSProp optimizers.',
    subject: 'Computer Science & AI',
    deadline: getPastDate(1),
    priority: 'high',
    estimatedDuration: 60,
    actualDuration: 65,
    status: 'completed',
    completedAt: getPastDate(1),
    subtasks: [
      { id: 'sub-5-1', title: 'Read Adam Optimizer original paper section 3', completed: true },
      { id: 'sub-5-2', title: 'Write summary comparison table', completed: true },
    ],
    createdAt: getPastDate(4),
  },
  {
    id: 'task-6',
    title: 'World History: Renaissance Art & Politics Essay Draft',
    description: 'Outline 1,500 word research paper comparing Florentine patron systems to Venetian maritime trade wealth.',
    subject: 'World History & Literature',
    deadline: getPastDate(0),
    priority: 'low',
    estimatedDuration: 45,
    actualDuration: 50,
    status: 'completed',
    completedAt: getPastDate(0),
    subtasks: [
      { id: 'sub-6-1', title: 'Gather 4 peer-reviewed academic citations', completed: true },
      { id: 'sub-6-2', title: 'Draft introduction paragraph & thesis statement', completed: true },
    ],
    createdAt: getPastDate(5),
  },
];

export const INITIAL_USER: UserProfile = {
  name: 'Alex_Scholar',
  username: 'Alex_Scholar',
  email: 'alex.scholar@university.edu',
  university: 'Stanford University',
  major: 'Computer Science & Applied Math',
  streak: 7,
  lastActiveDate: new Date().toISOString().split('T')[0],
  xp: 1450,
  level: 3,
  totalFocusMinutes: 480, // 8 hours
  preferences: {
    darkMode: false,
    soundEnabled: true,
    theme: 'violet',
    pomodoroDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
  },
};

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge-1',
    title: 'First Step',
    description: 'Completed your very first study task on AI Study Planner Pro',
    icon: 'CheckCircle2',
    unlocked: true,
    unlockedAt: getPastDate(7),
    progress: 100,
    category: 'completion',
  },
  {
    id: 'badge-2',
    title: '7-Day Streak',
    description: 'Logged into your planner and stayed productive for 7 consecutive days',
    icon: 'Flame',
    unlocked: true,
    unlockedAt: getPastDate(0),
    progress: 100,
    category: 'streak',
  },
  {
    id: 'badge-3',
    title: 'Productivity Master',
    description: 'Complete 25 high and medium priority study tasks',
    icon: 'Trophy',
    unlocked: false,
    progress: 68,
    category: 'completion',
  },
  {
    id: 'badge-4',
    title: 'Deep Focus Master',
    description: 'Accumulate over 10 hours of focused Pomodoro study sessions',
    icon: 'Clock',
    unlocked: false,
    progress: 80, // 8 hours of 10
    category: 'focus',
  },
  {
    id: 'badge-5',
    title: 'Math Whiz',
    description: 'Complete 5 calculus or mathematics assignments ahead of deadline',
    icon: 'Calculator',
    unlocked: false,
    progress: 60,
    category: 'subject',
  },
  {
    id: 'badge-6',
    title: 'Early Bird Achiever',
    description: 'Finish a study task before 9:00 AM in the morning',
    icon: 'Sun',
    unlocked: true,
    unlockedAt: getPastDate(2),
    progress: 100,
    category: 'mastery',
  },
];

export const MOTIVATIONAL_QUOTES: MotivationalQuote[] = [
  {
    quote: "A goal without a plan is just a wish.",
    author: "Antoine de Saint-Exupéry",
    category: "Discipline"
  },
  {
    quote: "The expert in anything was once a beginner.",
    author: "Helen Hayes",
    category: "Learning"
  },
  {
    quote: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln",
    category: "Discipline"
  },
  {
    quote: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier",
    category: "Success"
  },
  {
    quote: "Live as if you were to die tomorrow. Learn as if you were to live forever.",
    author: "Mahatma Gandhi",
    category: "Growth"
  },
  {
    quote: "Focus on being productive instead of busy.",
    author: "Tim Ferriss",
    category: "Productivity"
  }
];
