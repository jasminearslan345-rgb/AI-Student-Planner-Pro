import React from 'react';
import { useApp } from '../../store/useStore';
import { ActiveTab } from '../../types';
import {
  LayoutDashboard,
  CheckSquare,
  BarChart2,
  Sparkles,
  Calendar as CalendarIcon,
  Trophy,
  Timer,
  Home,
  ShieldCheck
} from 'lucide-react';

interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge?: string | number;
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, tasks, user } = useApp();

  const pendingTasksCount = tasks.filter((t) => t.status !== 'completed').length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Study Tasks', icon: CheckSquare, badge: pendingTasksCount > 0 ? pendingTasksCount : undefined },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles, badge: 'AI' },
    { id: 'calendar', label: 'Schedule', icon: CalendarIcon },
    { id: 'gamification', label: 'Gamification', icon: Trophy, badge: `Lvl ${user.level}` },
    { id: 'pomodoro', label: 'Focus Timer', icon: Timer },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck, badge: 'Admin' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-white/40 dark:border-white/10 shrink-0 p-4 shadow-xl shadow-purple-900/5 h-fit">
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            Navigation
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-white backdrop-blur-xs'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : item.badge === 'AI'
                        ? 'bg-purple-100/80 text-[#6C4DF6] dark:bg-purple-950/80 dark:text-purple-300'
                        : item.badge === 'Admin'
                        ? 'bg-amber-100/80 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300'
                        : 'bg-white/40 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border border-white/20 dark:border-white/10'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Landing Link & Quote card */}
        <div className="mt-8 pt-6 border-t border-white/20 dark:border-white/10 space-y-3">
          <button
            onClick={() => setActiveTab('landing')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/40 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Landing Page & Demo</span>
          </button>

          <div className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-800/30 backdrop-blur-md border border-white/40 dark:border-white/10 text-xs shadow-xs">
            <p className="italic text-slate-600 dark:text-purple-200/90 font-serif leading-relaxed text-[11px]">
              "A goal without a plan is just a wish."
            </p>
            <p className="mt-1.5 text-[10px] font-semibold text-purple-700 dark:text-purple-400 text-right">
              — Antoine de Saint-Exupéry
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-t border-white/30 dark:border-white/10 z-40 px-2 py-1.5 flex justify-around items-center">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                isActive
                  ? 'text-[#6C4DF6] dark:text-purple-400 font-bold'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

