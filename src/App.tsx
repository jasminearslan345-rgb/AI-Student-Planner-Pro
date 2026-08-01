import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './store/useStore';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { CelebrationModal } from './components/common/CelebrationModal';
import { LandingPage } from './components/landing/LandingPage';

import { DashboardView } from './components/dashboard/DashboardView';
import { TaskManagementView } from './components/tasks/TaskManagementView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { AiAssistantView } from './components/ai/AiAssistantView';
import { CalendarView } from './components/calendar/CalendarView';
import { PomodoroView } from './components/pomodoro/PomodoroView';
import { GamificationView } from './components/gamification/GamificationView';
import { AdminPanelView } from './components/admin/AdminPanelView';

import { AuthModal } from './components/auth/AuthModal';
import { TaskModal } from './components/tasks/TaskModal';
import { Task } from './types';

const MainLayout: React.FC = () => {
  const { activeTab, isAuthenticated } = useApp();

  // Auth modal states
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Task modal states
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Enforce Authorization Gate: Open AuthModal if not authenticated
  useEffect(() => {
    if (!isAuthenticated && activeTab !== 'landing') {
      setIsAuthOpen(true);
    }
  }, [isAuthenticated, activeTab]);

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleOpenNewTask = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  // If user is on landing page view
  if (activeTab === 'landing') {
    return (
      <LandingPage
        onOpenLogin={() => handleOpenAuth('login')}
        onOpenRegister={() => handleOpenAuth('register')}
      />
    );
  }

  return (
    <div className="relative min-h-screen theme-bg-gradient text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-all duration-300 overflow-x-hidden">
      {/* Mesh Ambient Gradient Blobs for Dynamic Theme Frosted Glass Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 theme-blob-primary rounded-full blur-3xl transition-all duration-500" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 theme-blob-accent rounded-full blur-3xl transition-all duration-500" />
        <div className="absolute bottom-10 left-1/4 w-80 h-80 theme-blob-primary rounded-full blur-3xl transition-all duration-500 opacity-30" />
        <div className="absolute top-2/3 right-1/3 w-80 h-80 theme-blob-accent rounded-full blur-3xl transition-all duration-500 opacity-20" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Header */}
        <Header />

        {/* Body Grid with Sidebar */}
        <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-8">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content View Switcher */}
          <main className="flex-1 min-w-0">
            {activeTab === 'dashboard' && (
              <DashboardView onOpenNewTaskModal={handleOpenNewTask} />
            )}

            {activeTab === 'tasks' && (
              <TaskManagementView
                onOpenNewTaskModal={handleOpenNewTask}
                onEditTask={handleOpenEditTask}
              />
            )}

            {activeTab === 'analytics' && <AnalyticsView />}

            {activeTab === 'ai-assistant' && <AiAssistantView />}

            {activeTab === 'calendar' && <CalendarView />}

            {activeTab === 'pomodoro' && <PomodoroView />}

            {activeTab === 'gamification' && <GamificationView />}

            {activeTab === 'admin' && <AdminPanelView />}
          </main>
        </div>
      </div>

      {/* Global Modals */}
      <AuthModal
        isOpen={isAuthOpen || (!isAuthenticated && activeTab !== 'landing')}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
      />

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        taskToEdit={editingTask}
      />

      <CelebrationModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

