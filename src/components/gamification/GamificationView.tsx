import React from 'react';
import { useApp } from '../../store/useStore';
import { Flame, Award, Zap, ShieldAlert, Sparkles, CheckCircle2, Lock } from 'lucide-react';

export const GamificationView: React.FC = () => {
  const { user, badges } = useApp();

  const xpForNextLevel = user.level * 100;
  const xpProgressPercent = Math.min(100, Math.round((user.xp / xpForNextLevel) * 100));

  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">
          Gamification & Achievement Center
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Level up your study habits, unlock badges, and build unbreakable streak discipline.
        </p>
      </div>

      {/* Level & XP Hero Card */}
      <div 
        className="p-6 sm:p-8 rounded-3xl text-white shadow-xl shadow-black/10 relative overflow-hidden transition-all duration-300"
        style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}
      >
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-black shadow-lg">
                ⚡ {user.level}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                  Student Rank
                </span>
                <h2 className="text-xl sm:text-2xl font-black">Level {user.level} Scholar</h2>
                <p className="text-xs text-white/90 mt-0.5">
                  Keep completing study tasks to unlock high-tier badges!
                </p>
              </div>
            </div>

            {/* Streak Pill */}
            <div className="px-5 py-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-3">
              <Flame className="w-6 h-6 text-amber-300 fill-amber-300 animate-pulse" />
              <div>
                <p className="text-[10px] uppercase font-bold text-white/80">Active Streak</p>
                <p className="text-lg font-black text-white">{user.streak} Days Fire</p>
              </div>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-white/90">
              <span>XP Progress</span>
              <span>
                {user.xp} / {xpForNextLevel} XP ({xpProgressPercent}%)
              </span>
            </div>
            <div className="w-full bg-black/20 h-3 rounded-full overflow-hidden p-0.5 border border-white/20">
              <div
                className="bg-white h-full rounded-full transition-all duration-500 shadow-sm"
                style={{ width: `${xpProgressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Badges Matrix */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" style={{ color: 'var(--primary)' }} />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Achievement Badges ({unlockedBadgesCount}/{badges.length})
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-3 backdrop-blur-xl ${
                badge.unlocked
                  ? 'bg-white/50 dark:bg-slate-900/50 border-white/50 dark:border-white/10 shadow-lg'
                  : 'bg-white/20 dark:bg-slate-900/20 border-white/20 dark:border-white/5 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                    badge.unlocked
                      ? 'bg-purple-100 dark:bg-purple-950/70'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                  }`}
                  style={badge.unlocked ? { backgroundColor: 'rgba(var(--primary-rgb), 0.15)', color: 'var(--primary)' } : {}}
                >
                  {badge.icon}
                </div>

                {badge.unlocked ? (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Unlocked
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Locked
                  </span>
                )}
              </div>

              <div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {badge.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {badge.description}
                </p>
              </div>

              {badge.unlockedAt && (
                <span className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold">
                  Earned {new Date(badge.unlockedAt).toLocaleDateString()}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
