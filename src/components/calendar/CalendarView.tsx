import React, { useState } from 'react';
import { useApp } from '../../store/useStore';
import { Task } from '../../types';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Plus, CheckCircle2 } from 'lucide-react';

export const CalendarView: React.FC = () => {
  const { tasks, toggleTaskComplete } = useApp();
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [currentDate, setCurrentDate] = useState(new Date());

  // Navigation handlers
  const handlePrev = () => {
    const next = new Date(currentDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() - 1);
    else if (viewMode === 'week') next.setDate(next.getDate() - 7);
    else next.setDate(next.getDate() - 1);
    setCurrentDate(next);
  };

  const handleNext = () => {
    const next = new Date(currentDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() + 1);
    else if (viewMode === 'week') next.setDate(next.getDate() + 7);
    else next.setDate(next.getDate() + 1);
    setCurrentDate(next);
  };

  // Monthly Calendar Generation
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  // Map tasks to dates (YYYY-MM-DD format)
  const taskDateMap: Record<string, Task[]> = {};
  tasks.forEach((t) => {
    const dStr = t.deadline ? t.deadline.split('T')[0] : '';
    if (dStr) {
      if (!taskDateMap[dStr]) taskDateMap[dStr] = [];
      taskDateMap[dStr].push(t);
    }
  });

  const getDayDateString = (dayNum: number) => {
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(dayNum).padStart(2, '0');
    return `${year}-${mStr}-${dStr}`;
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Calendar & Study Planner
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Map out your monthly exam schedules, weekly assignments, and daily study blocks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Switcher */}
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                viewMode === 'month'
                  ? 'bg-white dark:bg-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
              style={viewMode === 'month' ? { color: 'var(--primary)' } : {}}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                viewMode === 'week'
                  ? 'bg-white dark:bg-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
              style={viewMode === 'week' ? { color: 'var(--primary)' } : {}}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                viewMode === 'day'
                  ? 'bg-white dark:bg-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
              style={viewMode === 'day' ? { color: 'var(--primary)' } : {}}
            >
              Daily Agenda
            </button>
          </div>
        </div>
      </div>

      {/* Date Navigator Bar */}
      <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={handleNext}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-800"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={() => setCurrentDate(new Date())}
          className="px-3 py-1.5 rounded-xl border border-white/30 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-800 backdrop-blur-xs"
        >
          Today
        </button>
      </div>

      {/* Monthly View Grid */}
      {viewMode === 'month' && (
        <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-white/40 dark:border-white/10 p-4 shadow-lg overflow-hidden">
          {/* Days Header */}
          <div className="grid grid-cols-7 text-center font-bold text-xs text-slate-400 border-b border-white/20 dark:border-white/10 pb-3">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2 mt-2">
            {/* Blank leading days */}
            {[...Array(firstDayOfMonth)].map((_, i) => (
              <div key={`blank-${i}`} className="h-24 sm:h-28 rounded-2xl bg-white/10 dark:bg-slate-800/20 backdrop-blur-xs" />
            ))}

            {/* Days of current month */}
            {[...Array(daysInMonth)].map((_, i) => {
              const dayNum = i + 1;
              const dateStr = getDayDateString(dayNum);
              const dayTasks = taskDateMap[dateStr] || [];
              const isToday =
                new Date().getDate() === dayNum &&
                new Date().getMonth() === month &&
                new Date().getFullYear() === year;

              return (
                <div
                  key={dayNum}
                  className={`h-24 sm:h-28 p-2 rounded-2xl border transition-all flex flex-col justify-between backdrop-blur-md ${
                    isToday
                      ? 'bg-white/60 dark:bg-slate-800/60 shadow-xs'
                      : 'border-white/30 dark:border-white/10 bg-white/30 dark:bg-slate-800/20 hover:border-white/60'
                  }`}
                  style={isToday ? { borderColor: 'var(--primary)' } : {}}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-extrabold ${
                        isToday
                          ? 'w-6 h-6 rounded-full text-white flex items-center justify-center shadow-xs'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                      style={isToday ? { backgroundColor: 'var(--primary)' } : {}}
                    >
                      {dayNum}
                    </span>
                    {dayTasks.length > 0 && (
                      <span 
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded-full border"
                        style={{ backgroundColor: 'rgba(var(--primary-rgb), 0.12)', color: 'var(--primary)', borderColor: 'rgba(var(--primary-rgb), 0.3)' }}
                      >
                        {dayTasks.length}
                      </span>
                    )}
                  </div>

                  {/* Task preview pills */}
                  <div className="space-y-1 overflow-y-auto max-h-16 pr-0.5 text-[10px]">
                    {dayTasks.map((t) => (
                      <div
                        key={t.id}
                        className={`px-1.5 py-0.5 rounded truncate font-medium ${
                          t.status === 'completed'
                            ? 'bg-emerald-100/80 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 line-through border border-emerald-200/50'
                            : t.priority === 'high'
                            ? 'bg-rose-100/80 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200/50'
                            : 'bg-purple-100/80 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200/50'
                        }`}
                        title={t.title}
                      >
                        {t.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Weekly Planner View */}
      {viewMode === 'week' && (
        <div className="grid md:grid-cols-7 gap-3">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
            <div
              key={day}
              className="p-4 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 space-y-3 min-h-[300px]"
            >
              <div className="pb-2 border-b border-white/20 dark:border-white/10 font-bold text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>{day} Schedule</span>
                <span className="text-purple-500">Day {idx + 1}</span>
              </div>

              <div className="space-y-2">
                {tasks.slice(idx * 2, idx * 2 + 2).map((t) => (
                  <div
                    key={t.id}
                    className="p-2.5 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-white/30 dark:border-white/10 text-xs space-y-1 backdrop-blur-md"
                  >
                    <span className="text-[10px] font-bold text-purple-600 uppercase">
                      {t.subject}
                    </span>
                    <p className="font-bold text-slate-900 dark:text-white truncate">{t.title}</p>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock className="w-3 h-3 text-purple-500" />
                      <span>{t.estimatedDuration} mins</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Daily Agenda View */}
      {viewMode === 'day' && (
        <div className="p-6 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Daily Timeline Agenda
          </h3>
          <div className="space-y-3">
            {tasks.map((task, idx) => (
              <div
                key={task.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between gap-4 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-purple-600 dark:text-purple-400 font-bold w-16">
                    0{8 + idx}:00 AM
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{task.title}</h4>
                    <p className="text-[11px] text-slate-500">{task.subject}</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleTaskComplete(task.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 ${
                    task.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-purple-100 text-[#6C4DF6] dark:bg-purple-950 dark:text-purple-300'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{task.status === 'completed' ? 'Done' : 'Mark Complete'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
