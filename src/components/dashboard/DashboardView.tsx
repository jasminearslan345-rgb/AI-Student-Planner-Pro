import React, { useState, useEffect } from 'react';
import { useApp } from '../../store/useStore';
import { fetchAIMotivation, fetchAIRecommendations } from '../../services/aiService';
import { MotivationalQuote, AIRecommendation } from '../../types';
import {
  CheckCircle2,
  Clock,
  Flame,
  Zap,
  Sparkles,
  Plus,
  ArrowUpRight,
  Brain,
  Timer,
  Calendar,
  AlertCircle,
  TrendingUp,
  Award
} from 'lucide-react';

interface DashboardViewProps {
  onOpenNewTaskModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onOpenNewTaskModal }) => {
  const {
    user,
    tasks,
    setActiveTab,
    toggleTaskComplete,
    searchQuery,
  } = useApp();

  const [quote, setQuote] = useState<MotivationalQuote>({
    quote: "A goal without a plan is just a wish.",
    author: "Antoine de Saint-Exupéry",
    category: "Discipline",
  });
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [aiRecs, setAiRecs] = useState<AIRecommendation[]>([]);
  const [loadingRecs, setLoadingRecs] = useState(false);

  // Filter tasks based on search
  const filteredTasks = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const pendingTasks = tasks.filter((t) => t.status !== 'completed').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Dynamic Productivity Score Calculation
  const productivityScore = Math.min(
    100,
    Math.round(completionRate * 0.5 + Math.min(30, user.streak * 4) + Math.min(20, user.totalFocusMinutes / 30))
  );

  const focusHours = (user.totalFocusMinutes / 60).toFixed(1);

  // Fetch AI Motivation & Recommendations on mount
  useEffect(() => {
    let isMounted = true;

    async function loadAIData() {
      setLoadingQuote(true);
      setLoadingRecs(true);
      try {
        const [qData, rData] = await Promise.all([
          fetchAIMotivation('academic discipline and focus'),
          fetchAIRecommendations(tasks, user),
        ]);
        if (isMounted) {
          if (qData?.quote) setQuote(qData);
          if (rData?.length) setAiRecs(rData);
        }
      } catch (e) {
        console.warn('AI fetch fallback used', e);
      } finally {
        if (isMounted) {
          setLoadingQuote(false);
          setLoadingRecs(false);
        }
      }
    }

    loadAIData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Get urgent tasks (high priority or due today)
  const urgentTasks = filteredTasks
    .filter((t) => t.status !== 'completed')
    .sort((a, b) => (a.priority === 'high' ? -1 : 1))
    .slice(0, 4);

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div 
        className="relative overflow-hidden rounded-3xl backdrop-blur-xl border border-white/20 p-6 sm:p-8 text-white shadow-xl transition-all duration-300"
        style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}
      >
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Study Coach Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Ready to crush your study goals today?
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-white/90 max-w-xl leading-relaxed">
              You have <span className="font-bold underline">{pendingTasks} active tasks</span> pending.{' '}
              {urgentTasks.length > 0 && `Your top focus is ${urgentTasks[0]?.title}.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenNewTaskModal}
              className="px-5 py-3 rounded-2xl bg-white font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              style={{ color: 'var(--primary)' }}
            >
              <Plus className="w-4 h-4" />
              <span>New Task</span>
            </button>
            <button
              onClick={() => setActiveTab('pomodoro')}
              className="px-5 py-3 rounded-2xl bg-white/15 backdrop-blur-md text-white font-bold text-xs sm:text-sm border border-white/20 hover:bg-white/25 transition-all flex items-center gap-2"
            >
              <Timer className="w-4 h-4" />
              <span>Start Focus Timer</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Total Tasks */}
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Tasks</span>
            <Calendar className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{totalTasks}</p>
          <span className="text-[10px] text-slate-500 font-medium">Recorded in planner</span>
        </div>

        {/* Completed Tasks */}
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{completedTasks}</p>
          <span className="text-[10px] text-emerald-600 font-bold">{completionRate}% Completion Rate</span>
        </div>

        {/* Pending Tasks */}
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Pending</span>
            <AlertCircle className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{pendingTasks}</p>
          <span className="text-[10px] text-amber-600 font-medium">To be completed</span>
        </div>

        {/* Productivity Score */}
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Score</span>
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{productivityScore}/100</p>
          <span className="text-[10px] text-slate-500 font-medium">Dynamic AI index</span>
        </div>

        {/* Study Streak */}
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Streak</span>
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
          </div>
          <p className="text-2xl font-black text-orange-500">{user.streak} Days</p>
          <span className="text-[10px] text-slate-500 font-medium">Active consecutive</span>
        </div>

        {/* Focus Hours */}
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Focus Hours</span>
            <Clock className="w-4 h-4 text-violet-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{focusHours}h</p>
          <span className="text-[10px] text-purple-600 font-medium">Logged Pomodoro</span>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left 7 cols: Urgent Tasks & Subtask list */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Urgent Priority Study Tasks
              </h3>
            </div>
            <button
              onClick={() => setActiveTab('tasks')}
              className="text-xs font-bold text-[#6C4DF6] hover:underline flex items-center gap-1"
            >
              <span>View All ({tasks.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {urgentTasks.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  All urgent tasks completed!
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Enjoy your break or add a new task to keep building your streak.
                </p>
                <button
                  onClick={onOpenNewTaskModal}
                  className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-[#6C4DF6] text-white"
                >
                  + Add New Task
                </button>
              </div>
            ) : (
              urgentTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:border-[#6C4DF6]/50 transition-all group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleTaskComplete(task.id)}
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors shrink-0 mt-0.5 ${
                          task.status === 'completed'
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'border-slate-300 dark:border-slate-600 hover:border-purple-500'
                        }`}
                      >
                        {task.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                      </button>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-950/80 px-2 py-0.5 rounded-md border border-purple-200/50 dark:border-purple-800/50">
                            {task.subject}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                              task.priority === 'high'
                                ? 'bg-rose-100/80 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-200/50 dark:border-rose-800/50'
                                : task.priority === 'medium'
                                ? 'bg-amber-100/80 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800/50'
                                : 'bg-slate-100/80 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50'
                            }`}
                          >
                            {task.priority} Priority
                          </span>
                        </div>

                        <h4
                          className={`font-bold text-sm text-slate-900 dark:text-white mt-1.5 ${
                            task.status === 'completed' ? 'line-through text-slate-400' : ''
                          }`}
                        >
                          {task.title}
                        </h4>

                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {task.description}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-purple-500" />
                        <span>{task.estimatedDuration}m</span>
                      </div>
                    </div>
                  </div>

                  {/* Subtask count bar */}
                  {task.subtasks.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/20 dark:border-white/10 flex items-center justify-between text-xs text-slate-500">
                      <span>
                        Subtasks:{' '}
                        <strong className="text-slate-900 dark:text-white">
                          {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
                        </strong>
                      </span>
                      <div className="w-24 bg-white/40 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#6C4DF6] h-full rounded-full transition-all"
                          style={{
                            width: `${
                              (task.subtasks.filter((s) => s.completed).length /
                                task.subtasks.length) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right 5 cols: AI Motivation & AI Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          {/* AI Motivational Quote Card */}
          <div className="p-6 rounded-3xl bg-white/30 dark:bg-purple-950/20 backdrop-blur-xl border border-white/40 dark:border-white/10 relative overflow-hidden shadow-lg shadow-purple-900/5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#6C4DF6] uppercase tracking-wider mb-2">
              <Brain className="w-4 h-4 text-[#6C4DF6]" />
              <span>Daily AI Motivational Insight</span>
            </div>

            {loadingQuote ? (
              <div className="py-6 text-center text-xs text-slate-400 animate-pulse">
                Fetching inspirational wisdom...
              </div>
            ) : (
              <div>
                <blockquote className="text-sm font-semibold italic text-slate-800 dark:text-purple-100 leading-relaxed font-serif">
                  "{quote.quote}"
                </blockquote>
                <p className="mt-2 text-xs font-bold text-purple-700 dark:text-purple-300 text-right">
                  — {quote.author}
                </p>
              </div>
            )}
          </div>

          {/* AI Study Recommendations */}
          <div className="p-6 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6C4DF6]" />
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Smart Study Recommendations
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('ai-assistant')}
                className="text-[11px] font-bold text-[#6C4DF6] hover:underline"
              >
                Ask Assistant →
              </button>
            </div>

            <div className="space-y-3">
              {loadingRecs ? (
                <div className="py-6 text-center text-xs text-slate-400 animate-pulse">
                  Analyzing tasks & deadlines...
                </div>
              ) : aiRecs.length === 0 ? (
                <div className="p-4 rounded-xl bg-white/40 dark:bg-slate-800/40 text-xs text-slate-500 text-center border border-white/20 dark:border-white/10">
                  Add more tasks to generate smart AI priority insights!
                </div>
              ) : (
                aiRecs.slice(0, 2).map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {rec.title}
                      </span>
                      <span className="text-[10px] font-bold text-purple-600 bg-purple-100/80 dark:bg-purple-900/60 px-2 py-0.5 rounded-full border border-purple-200/50">
                        {rec.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {rec.reason}
                    </p>
                    <div className="mt-2 pt-2 border-t border-white/20 dark:border-white/10 text-[11px] font-semibold text-purple-700 dark:text-purple-300 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-500" />
                      <span>{rec.actionableStep}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
