import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Task, Subject, Badge, UserProfile, ActiveTab, StudySession, Priority, TaskStatus, AppTheme } from '../types';
import { INITIAL_TASKS, DEFAULT_SUBJECTS, INITIAL_USER, INITIAL_BADGES } from '../constants/initialData';
import { soundFX } from '../utils/audio';
import { triggerCelebrationConfetti } from '../utils/confetti';

interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'badge';
}

interface AppContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  isAdminAuthenticated: boolean;
  activeTab: ActiveTab;
  tasks: Task[];
  subjects: Subject[];
  badges: Badge[];
  studySessions: StudySession[];
  notifications: AppNotification[];
  searchQuery: string;
  subjectFilter: string;
  priorityFilter: string;
  statusFilter: string;
  isCelebrationModalOpen: boolean;
  celebrationData: { title: string; subtitle: string; xpEarned: number } | null;
  googleSheetsWebhookUrl: string;

  // Actions
  login: (email: string, username?: string, name?: string) => void;
  register: (username: string, email: string, name?: string) => void;
  logout: () => void;
  adminLogin: (password: string) => boolean;
  adminLogout: () => void;
  setActiveTab: (tab: ActiveTab) => void;
  toggleDarkMode: () => void;
  toggleSound: () => void;
  setAppTheme: (theme: AppTheme) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'status' | 'actualDuration'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskComplete: (id: string) => void;
  toggleSubTaskComplete: (taskId: string, subtaskId: string) => void;
  addSubTask: (taskId: string, title: string) => void;
  setTaskSubtasks: (taskId: string, subtaskTitles: string[]) => void;
  addStudySession: (durationMinutes: number, subject: string, taskId?: string, notes?: string) => void;
  addSubject: (name: string, color: string) => void;
  setSearchQuery: (query: string) => void;
  setSubjectFilter: (filter: string) => void;
  setPriorityFilter: (filter: string) => void;
  setStatusFilter: (filter: string) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  closeCelebrationModal: () => void;
  triggerMilestoneCelebration: (title: string, subtitle: string, xpEarned: number) => void;
  
  // Admin & Customizer Actions
  updateBadgeAdmin: (badgeId: string, updates: Partial<Badge>) => void;
  updateUserAdmin: (updates: Partial<UserProfile>) => void;
  updateChartDataAdmin: (extraFocusMinutes: number, extraXp: number, extraTasksCompleted: number) => void;
  setGoogleSheetsWebhookUrl: (url: string) => void;
  syncToGoogleSheets: () => Promise<boolean>;
}

const STORAGE_KEYS = {
  USER: 'ai_study_user_v2',
  TASKS: 'ai_study_tasks_v2',
  SUBJECTS: 'ai_study_subjects_v2',
  BADGES: 'ai_study_badges_v2',
  SESSIONS: 'ai_study_sessions_v2',
  AUTH: 'ai_study_auth_v2',
  NOTIFS: 'ai_study_notifs_v2',
  SHEET_URL: 'ai_study_sheets_url_v2',
  ADMIN_AUTH: 'ai_study_admin_auth_v2',
};

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUTH);
      return saved ? saved === 'true' : false; // Default requires auth per user instruction
    } catch {
      return false;
    }
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTabState] = useState<ActiveTab>('dashboard');

  const [googleSheetsWebhookUrl, setGoogleSheetsWebhookUrlState] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.SHEET_URL) || '';
    } catch {
      return '';
    }
  });

  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SUBJECTS);
      return saved ? JSON.parse(saved) : DEFAULT_SUBJECTS;
    } catch {
      return DEFAULT_SUBJECTS;
    }
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BADGES);
      return saved ? JSON.parse(saved) : INITIAL_BADGES;
    } catch {
      return INITIAL_BADGES;
    }
  });

  const [studySessions, setStudySessions] = useState<StudySession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      return saved ? JSON.parse(saved) : [
        { id: 'sess-1', subject: 'Mathematics & Calculus', durationMinutes: 45, timestamp: new Date(Date.now() - 86400000).toISOString() },
        { id: 'sess-2', subject: 'Computer Science & AI', durationMinutes: 60, timestamp: new Date(Date.now() - 172800000).toISOString() },
        { id: 'sess-3', subject: 'Data Structures & Algorithms', durationMinutes: 50, timestamp: new Date(Date.now() - 259200000).toISOString() },
      ];
    } catch {
      return [];
    }
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFS);
      return saved ? JSON.parse(saved) : [
        {
          id: 'n-1',
          title: '🔥 7-Day Streak Active!',
          message: 'You have maintained your study streak for 7 consecutive days!',
          timestamp: new Date().toISOString(),
          read: false,
          type: 'success',
        },
        {
          id: 'n-2',
          title: '⚡ Upcoming Deadline',
          message: 'Calculus III Problem Set is due today at 10:00 PM.',
          timestamp: new Date().toISOString(),
          read: false,
          type: 'warning',
        },
      ];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [isCelebrationModalOpen, setIsCelebrationModalOpen] = useState(false);
  const [celebrationData, setCelebrationData] = useState<{ title: string; subtitle: string; xpEarned: number } | null>(null);

  // Sync dark mode class and theme on document element
  useEffect(() => {
    const isDark = !!user.preferences?.darkMode;
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const theme = user.preferences?.theme || 'violet';
    document.documentElement.setAttribute('data-theme', theme);

    soundFX.setEnabled(user.preferences?.soundEnabled ?? true);
  }, [user.preferences?.darkMode, user.preferences?.theme, user.preferences?.soundEnabled]);

  // Persist states to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(subjects));
      localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(studySessions));
      localStorage.setItem(STORAGE_KEYS.AUTH, String(isAuthenticated));
      localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, String(isAdminAuthenticated));
      localStorage.setItem(STORAGE_KEYS.NOTIFS, JSON.stringify(notifications));
      localStorage.setItem(STORAGE_KEYS.SHEET_URL, googleSheetsWebhookUrl);
    } catch (e) {
      console.warn('Storage sync failed', e);
    }
  }, [user, tasks, subjects, badges, studySessions, isAuthenticated, isAdminAuthenticated, notifications, googleSheetsWebhookUrl]);

  // Handle Tab changes
  const setActiveTab = useCallback((tab: ActiveTab) => {
    soundFX.playClick();
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Auth actions
  const login = useCallback((email: string, username?: string, name?: string) => {
    setIsAuthenticated(true);
    const finalUsername = username || email.split('@')[0];
    const finalName = name || finalUsername;

    setUser((prev) => ({
      ...prev,
      email,
      username: finalUsername,
      name: finalName,
    }));
    setActiveTabState('dashboard');
    soundFX.playSuccessFanfare();
  }, []);

  const register = useCallback((username: string, email: string, name?: string) => {
    setIsAuthenticated(true);
    const finalName = name || username;
    setUser((prev) => ({
      ...prev,
      username,
      name: finalName,
      email,
      streak: 1,
      xp: 200,
      level: 1,
    }));
    setActiveTabState('dashboard');
    soundFX.playSuccessFanfare();
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setIsAdminAuthenticated(false);
    setActiveTabState('dashboard');
    soundFX.playClick();
  }, []);

  // Admin Login (Password: june2367pk)
  const adminLogin = useCallback((password: string): boolean => {
    if (password === 'june2367pk') {
      setIsAdminAuthenticated(true);
      soundFX.playSuccessFanfare();
      triggerCelebrationConfetti();
      return true;
    }
    return false;
  }, []);

  const adminLogout = useCallback(() => {
    setIsAdminAuthenticated(false);
    soundFX.playClick();
  }, []);

  const setAppTheme = useCallback((theme: AppTheme) => {
    setUser((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        theme,
      },
    }));
    soundFX.playClick();
  }, []);

  const setGoogleSheetsWebhookUrl = useCallback((url: string) => {
    setGoogleSheetsWebhookUrlState(url);
    soundFX.playClick();
  }, []);

  // Sync to Google Sheets Webhook or mock
  const syncToGoogleSheets = useCallback(async (): Promise<boolean> => {
    soundFX.playClick();
    const payload = {
      timestamp: new Date().toISOString(),
      user: {
        username: user.username || user.name,
        email: user.email,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        totalFocusMinutes: user.totalFocusMinutes,
      },
      tasks: tasks.map((t) => ({
        id: t.id,
        title: t.title,
        subject: t.subject,
        priority: t.priority,
        status: t.status,
        deadline: t.deadline,
      })),
      studySessions: studySessions.map((s) => ({
        id: s.id,
        subject: s.subject,
        durationMinutes: s.durationMinutes,
        timestamp: s.timestamp,
      })),
    };

    if (googleSheetsWebhookUrl.trim()) {
      try {
        await fetch(googleSheetsWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          mode: 'no-cors',
          body: JSON.stringify(payload),
        });
        soundFX.playSuccessFanfare();
        return true;
      } catch (e) {
        console.error('Google Sheets sync HTTP error', e);
        return false;
      }
    } else {
      // Simulate sync locally
      await new Promise((res) => setTimeout(res, 800));
      soundFX.playSuccessFanfare();
      return true;
    }
  }, [user, tasks, studySessions, googleSheetsWebhookUrl]);

  const toggleDarkMode = useCallback(() => {
    setUser((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        darkMode: !prev.preferences.darkMode,
      },
    }));
    soundFX.playClick();
  }, []);

  const toggleSound = useCallback(() => {
    setUser((prev) => {
      const nextSound = !prev.preferences.soundEnabled;
      soundFX.setEnabled(nextSound);
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          soundEnabled: nextSound,
        },
      };
    });
  }, []);

  // Celebration helper
  const triggerMilestoneCelebration = useCallback((title: string, subtitle: string, xpEarned: number) => {
    setCelebrationData({ title, subtitle, xpEarned });
    setIsCelebrationModalOpen(true);
    triggerCelebrationConfetti();
    soundFX.playSuccessFanfare();
  }, []);

  const closeCelebrationModal = useCallback(() => {
    setIsCelebrationModalOpen(false);
    setCelebrationData(null);
  }, []);

  // Admin modification helpers
  const updateBadgeAdmin = useCallback((badgeId: string, updates: Partial<Badge>) => {
    setBadges((prev) =>
      prev.map((b) => (b.id === badgeId ? { ...b, ...updates } : b))
    );
    soundFX.playChime();
  }, []);

  const updateUserAdmin = useCallback((updates: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
    soundFX.playChime();
  }, []);

  const updateChartDataAdmin = useCallback((extraFocusMinutes: number, extraXp: number, extraTasksCompleted: number) => {
    setUser((prev) => {
      const newXp = prev.xp + extraXp;
      const newLevel = Math.floor(newXp / 500) + 1;
      return {
        ...prev,
        totalFocusMinutes: prev.totalFocusMinutes + extraFocusMinutes,
        xp: newXp,
        level: newLevel,
        completedTasksCount: prev.completedTasksCount + extraTasksCompleted,
      };
    });
    // Add extra session to update charts
    const newSession: StudySession = {
      id: `sess-admin-${Date.now()}`,
      subject: 'Computer Science & AI',
      durationMinutes: extraFocusMinutes > 0 ? extraFocusMinutes : 30,
      timestamp: new Date().toISOString(),
    };
    setStudySessions((prev) => [newSession, ...prev]);
    soundFX.playSuccessFanfare();
  }, []);

  // XP calculation and leveling system
  const addXP = useCallback(
    (amount: number) => {
      setUser((prev) => {
        const nextXp = prev.xp + amount;
        const currentLevel = prev.level;
        const nextLevel = Math.floor(nextXp / 500) + 1;

        if (nextLevel > currentLevel) {
          triggerMilestoneCelebration(
            `🎉 LEVEL UP! You reached Level ${nextLevel}!`,
            `Your dedication is paying off. Keep pushing forward!`,
            amount
          );
        }

        return {
          ...prev,
          xp: nextXp,
          level: nextLevel,
        };
      });
    },
    [triggerMilestoneCelebration]
  );

  // Evaluate badge unlocking rules
  const evaluateBadges = useCallback(() => {
    setBadges((prevBadges) => {
      return prevBadges.map((b) => {
        if (b.unlocked) return b;
        let progress = b.progress;
        let unlocked = false;

        if (b.id === 'b-1' && user.streak >= 7) {
          unlocked = true;
          progress = 100;
        } else if (b.id === 'b-1') {
          progress = Math.min(100, Math.round((user.streak / 7) * 100));
        }

        if (b.id === 'b-2' && user.completedTasksCount >= 10) {
          unlocked = true;
          progress = 100;
        } else if (b.id === 'b-2') {
          progress = Math.min(100, Math.round((user.completedTasksCount / 10) * 100));
        }

        if (b.id === 'b-3' && user.totalFocusMinutes >= 1200) {
          unlocked = true;
          progress = 100;
        } else if (b.id === 'b-3') {
          progress = Math.min(100, Math.round((user.totalFocusMinutes / 1200) * 100));
        }

        if (unlocked) {
          triggerMilestoneCelebration(
            `🏆 Badge Unlocked: ${b.title}!`,
            b.description,
            200
          );
          return {
            ...b,
            unlocked: true,
            progress: 100,
            unlockedAt: new Date().toISOString(),
          };
        }

        return { ...b, progress };
      });
    });
  }, [user, triggerMilestoneCelebration]);

  // Tasks actions
  const addTask = useCallback(
    (taskData: Omit<Task, 'id' | 'createdAt' | 'status' | 'actualDuration'>) => {
      const newTask: Task = {
        ...taskData,
        id: `task-${Date.now()}`,
        status: 'todo',
        actualDuration: 0,
        createdAt: new Date().toISOString(),
        subtasks: taskData.subtasks || [],
      };

      setTasks((prev) => [newTask, ...prev]);
      soundFX.playPop();
      addXP(25);
    },
    [addXP]
  );

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    soundFX.playClick();
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    soundFX.playClick();
  }, []);

  const toggleTaskComplete = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id === id) {
            const isNowCompleted = t.status !== 'completed';
            const nextStatus: TaskStatus = isNowCompleted ? 'completed' : 'todo';

            if (isNowCompleted) {
              soundFX.playChime();
              addXP(50);
              setUser((u) => ({ ...u, completedTasksCount: u.completedTasksCount + 1 }));
            }

            return {
              ...t,
              status: nextStatus,
              completedAt: isNowCompleted ? new Date().toISOString() : undefined,
            };
          }
          return t;
        })
      );
      setTimeout(() => evaluateBadges(), 100);
    },
    [addXP, evaluateBadges]
  );

  const toggleSubTaskComplete = useCallback((taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId && t.subtasks) {
          const updatedSubtasks = t.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          const allCompleted = updatedSubtasks.every((st) => st.completed);
          soundFX.playPop();
          return {
            ...t,
            subtasks: updatedSubtasks,
            status: allCompleted ? 'completed' : t.status,
          };
        }
        return t;
      })
    );
  }, []);

  const addSubTask = useCallback((taskId: string, title: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const newSub = {
            id: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            title,
            completed: false,
          };
          return {
            ...t,
            subtasks: [...(t.subtasks || []), newSub],
          };
        }
        return t;
      })
    );
    soundFX.playClick();
  }, []);

  const setTaskSubtasks = useCallback((taskId: string, subtaskTitles: string[]) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const formattedSubtasks = subtaskTitles.map((stTitle, idx) => ({
            id: `sub-${Date.now()}-${idx}`,
            title: stTitle,
            completed: false,
          }));
          return {
            ...t,
            subtasks: formattedSubtasks,
          };
        }
        return t;
      })
    );
    soundFX.playSuccessFanfare();
  }, []);

  const addStudySession = useCallback(
    (durationMinutes: number, subject: string, taskId?: string, notes?: string) => {
      const newSession: StudySession = {
        id: `sess-${Date.now()}`,
        subject,
        durationMinutes,
        timestamp: new Date().toISOString(),
        taskId,
        notes,
      };

      setStudySessions((prev) => [newSession, ...prev]);

      setUser((prev) => ({
        ...prev,
        totalFocusMinutes: prev.totalFocusMinutes + durationMinutes,
      }));

      if (taskId) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === taskId
              ? { ...t, actualDuration: (t.actualDuration || 0) + durationMinutes }
              : t
          )
        );
      }

      addXP(Math.round(durationMinutes * 2));
      soundFX.playSuccessFanfare();

      triggerMilestoneCelebration(
        '🎯 Focus Session Complete!',
        `Awesome job! You logged ${durationMinutes} minutes of uninterrupted study in ${subject}.`,
        Math.round(durationMinutes * 2)
      );
      setTimeout(() => evaluateBadges(), 100);
    },
    [addXP, evaluateBadges, triggerMilestoneCelebration]
  );

  const addSubject = useCallback((name: string, color: string) => {
    const newSubject: Subject = {
      id: `sub-custom-${Date.now()}`,
      name,
      color,
    };
    setSubjects((prev) => [...prev, newSubject]);
    soundFX.playClick();
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        isAdminAuthenticated,
        activeTab,
        tasks,
        subjects,
        badges,
        studySessions,
        notifications,
        searchQuery,
        subjectFilter,
        priorityFilter,
        statusFilter,
        isCelebrationModalOpen,
        celebrationData,
        googleSheetsWebhookUrl,

        login,
        register,
        logout,
        adminLogin,
        adminLogout,
        setActiveTab,
        toggleDarkMode,
        toggleSound,
        setAppTheme,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskComplete,
        toggleSubTaskComplete,
        addSubTask,
        setTaskSubtasks,
        addStudySession,
        addSubject,
        setSearchQuery,
        setSubjectFilter,
        setPriorityFilter,
        setStatusFilter,
        markNotificationRead,
        clearAllNotifications,
        closeCelebrationModal,
        triggerMilestoneCelebration,

        updateBadgeAdmin,
        updateUserAdmin,
        updateChartDataAdmin,
        setGoogleSheetsWebhookUrl,
        syncToGoogleSheets,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
