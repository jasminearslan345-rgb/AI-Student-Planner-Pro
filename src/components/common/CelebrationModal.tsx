import React from 'react';
import { useApp } from '../../store/useStore';
import { Trophy, Sparkles, X, Award } from 'lucide-react';

export const CelebrationModal: React.FC = () => {
  const { isCelebrationModalOpen, celebrationData, closeCelebrationModal } = useApp();

  if (!isCelebrationModalOpen || !celebrationData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-purple-200 dark:border-purple-900/50 p-6 text-center overflow-hidden">
        {/* Decorative ambient background glow */}
        <div className="absolute -top-12 -left-12 w-36 h-36 bg-purple-500/20 rounded-full blur-2xl" />
        <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-indigo-500/20 rounded-full blur-2xl" />

        <button
          onClick={closeCelebrationModal}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Floating Trophy Icon */}
        <div className="relative mx-auto w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#6C4DF6] to-[#7C3AED] p-0.5 shadow-xl shadow-purple-500/30 flex items-center justify-center mb-5 animate-bounce">
          <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[22px] flex items-center justify-center">
            <Trophy className="w-10 h-10 text-amber-500 fill-amber-500" />
          </div>
        </div>

        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {celebrationData.title}
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed px-2">
          {celebrationData.subtitle}
        </p>

        <div className="mt-5 py-3 px-4 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/40 dark:to-slate-800 border border-purple-100 dark:border-purple-900/40 flex items-center justify-center gap-2">
          <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <span className="font-bold text-sm text-purple-700 dark:text-purple-300">
            +{celebrationData.xpEarned} XP Earned!
          </span>
        </div>

        <button
          onClick={closeCelebrationModal}
          className="mt-6 w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Keep Up the Great Work!
        </button>
      </div>
    </div>
  );
};
