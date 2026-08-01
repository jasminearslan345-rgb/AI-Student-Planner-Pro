import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../store/useStore';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, CheckCircle2, Flame, Award } from 'lucide-react';

export const PomodoroView: React.FC = () => {
  const { addStudySession, triggerCelebration } = useApp();

  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [duration, setDuration] = useState(25 * 60); // seconds
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [selectedTaskSubject, setSelectedTaskSubject] = useState('Mathematics & Calculus');
  const [completedSessionsCount, setCompletedSessionsCount] = useState(0);

  const timerRef = useRef<any>(null);

  // Handle Mode Selection & Preset Durations
  const handleModeChange = (newMode: 'work' | 'shortBreak' | 'longBreak') => {
    setMode(newMode);
    setIsRunning(false);
    clearInterval(timerRef.current);

    if (newMode === 'work') {
      setDuration(25 * 60);
      setTimeLeft(25 * 60);
    } else if (newMode === 'shortBreak') {
      setDuration(5 * 60);
      setTimeLeft(5 * 60);
    } else {
      setDuration(15 * 60);
      setTimeLeft(15 * 60);
    }
  };

  // Timer Tick Interval
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);

            // Trigger session completion logic
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, mode]);

  const handleTimerComplete = () => {
    const minutesSpent = Math.max(1, Math.round(duration / 60));

    // Record completed session
    addStudySession({
      subject: selectedTaskSubject,
      durationMinutes: minutesSpent,
      timestamp: new Date().toISOString(),
      type: mode === 'work' ? 'pomodoro' : 'break',
    });

    setCompletedSessionsCount((c) => c + 1);

    if (mode === 'work') {
      triggerCelebration('Pomodoro Mastered!', `Great job! You logged ${minutesSpent} minutes of intense study and earned +25 XP!`);
    }
  };

  const handleTogglePlay = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    clearInterval(timerRef.current);
    setTimeLeft(duration);
  };

  // Formatting mm:ss
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  // Progress Percentage
  const progressPercent = ((duration - timeLeft) / duration) * 100;
  const strokeDashoffset = 502 - (502 * progressPercent) / 100;

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Pomodoro Focus Studio
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Eliminate distractions, focus in intense timed blocks, and earn XP badges.
        </p>
      </div>

      {/* Main Timer Console */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 flex flex-col items-center justify-center space-y-8 relative overflow-hidden">
        {/* Preset Mode Tabs */}
        <div className="flex items-center rounded-2xl bg-white/30 dark:bg-slate-800/40 backdrop-blur-md border border-white/20 dark:border-white/10 p-1.5 shadow-inner">
          <button
            onClick={() => handleModeChange('work')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              mode === 'work'
                ? 'text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            style={mode === 'work' ? { backgroundColor: 'var(--primary)' } : {}}
          >
            🧠 25m Focus Block
          </button>
          <button
            onClick={() => handleModeChange('shortBreak')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              mode === 'shortBreak'
                ? 'bg-emerald-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ☕ 5m Short Break
          </button>
          <button
            onClick={() => handleModeChange('longBreak')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              mode === 'longBreak'
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            🌴 15m Long Break
          </button>
        </div>

        {/* Circular Progress Ring with Timer */}
        <div className="relative flex items-center justify-center my-4">
          <svg className="w-72 h-72 sm:w-80 sm:h-80 transform -rotate-90">
            <circle
              cx="160"
              cy="160"
              r="140"
              stroke="currentColor"
              strokeWidth="12"
              className="text-slate-200 dark:text-slate-800"
              fill="transparent"
            />
            <circle
              cx="160"
              cy="160"
              r="140"
              stroke={mode === 'work' ? 'var(--primary)' : mode === 'shortBreak' ? '#10b981' : '#3b82f6'}
              strokeWidth="12"
              className="transition-all duration-1000 ease-linear"
              fill="transparent"
              strokeDasharray={880}
              strokeDashoffset={880 - (880 * progressPercent) / 100}
              strokeLinecap="round"
            />
          </svg>

          {/* Time Text Display */}
          <div className="absolute text-center">
            <span className="text-5xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white font-mono">
              {formattedTime}
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2">
              {isRunning ? 'Session Active' : 'Paused / Ready'}
            </p>
          </div>
        </div>

        {/* Timer Control Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleReset}
            className="w-12 h-12 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/30 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700 flex items-center justify-center transition-all backdrop-blur-md"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={handleTogglePlay}
            className="px-8 py-4 rounded-2xl font-black text-base text-white shadow-xl transition-all flex items-center gap-3 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: mode === 'work' ? 'var(--primary)' : mode === 'shortBreak' ? '#10b981' : '#3b82f6',
            }}
          >
            {isRunning ? (
              <>
                <Pause className="w-6 h-6 fill-white" />
                <span>Pause Session</span>
              </>
            ) : (
              <>
                <Play className="w-6 h-6 fill-white ml-0.5" />
                <span>Start Focus</span>
              </>
            )}
          </button>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all backdrop-blur-md ${
              soundEnabled
                ? 'bg-purple-500/20 border-purple-300 dark:border-purple-800 text-[#6C4DF6]'
                : 'bg-white/40 dark:bg-slate-800/40 border-white/30 dark:border-white/10 text-slate-400'
            }`}
            title="Toggle Sound Effects"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>

        {/* Target Subject Selector */}
        <div className="pt-6 border-t border-white/20 dark:border-white/10 w-full max-w-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <span className="font-bold text-slate-700 dark:text-slate-300">
            Logging focus for subject:
          </span>
          <select
            value={selectedTaskSubject}
            onChange={(e) => setSelectedTaskSubject(e.target.value)}
            className="px-3 py-2 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value="Mathematics & Calculus">Mathematics & Calculus</option>
            <option value="Computer Science & AI">Computer Science & AI</option>
            <option value="Physics & Engineering">Physics & Engineering</option>
            <option value="Organic Chemistry">Organic Chemistry</option>
          </select>
        </div>
      </div>

      {/* Gamified Rewards Summary Card */}
      <div className="p-6 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 text-slate-900 dark:text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-900 flex items-center justify-center font-bold shadow-md shadow-amber-500/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm sm:text-base">Focus Sessions Completed Today</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Earn +25 XP and level badges for every finished 25m interval.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-right">
          <div className="px-4 py-2 rounded-2xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10">
            <span className="text-xs text-slate-500 dark:text-slate-400">Completed: </span>
            <strong className="text-emerald-500 font-extrabold text-sm">{completedSessionsCount} sessions</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
