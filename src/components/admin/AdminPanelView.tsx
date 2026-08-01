import React, { useState } from 'react';
import { useApp } from '../../store/useStore';
import { AppTheme } from '../../types';
import {
  ShieldCheck,
  Lock,
  Award,
  BarChart2,
  User,
  Palette,
  CheckCircle2,
  Plus,
  Sparkles,
  Check,
  Key
} from 'lucide-react';

export const AdminPanelView: React.FC = () => {
  const {
    user,
    badges,
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    updateBadgeAdmin,
    updateUserAdmin,
    updateChartDataAdmin,
    setAppTheme,
  } = useApp();

  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Admin adjustments form states
  const [bonusFocusHours, setBonusFocusHours] = useState<number>(2);
  const [bonusXP, setBonusXP] = useState<number>(500);
  const [editUsername, setEditUsername] = useState(user.username || user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editUniversity, setEditUniversity] = useState(user.university || '');
  const [editMajor, setEditMajor] = useState(user.major || '');

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const success = adminLogin(passwordInput);
    if (!success) {
      setErrorMsg('Incorrect authorization password. Access denied.');
    } else {
      setPasswordInput('');
    }
  };

  const showToast = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleApplyUserChanges = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserAdmin({
      username: editUsername,
      name: editUsername,
      email: editEmail,
      university: editUniversity,
      major: editMajor,
    });
    showToast('Updated student profile details successfully!');
  };

  const handleAddFocusHours = () => {
    updateChartDataAdmin(bonusFocusHours * 60, bonusXP, 1);
    showToast(`Added ${bonusFocusHours} hours focus time & +${bonusXP} XP! Charts updated.`);
  };

  const handleToggleBadgeUnlock = (badgeId: string, currentUnlocked: boolean) => {
    updateBadgeAdmin(badgeId, {
      unlocked: !currentUnlocked,
      progress: !currentUnlocked ? 100 : 0,
      unlockedAt: !currentUnlocked ? new Date().toISOString() : undefined,
    });
    showToast(`Updated badge state successfully.`);
  };

  const handleUpdateBadgeProgress = (badgeId: string, newProgress: number) => {
    const is100 = newProgress >= 100;
    updateBadgeAdmin(badgeId, {
      progress: newProgress,
      unlocked: is100,
      unlockedAt: is100 ? new Date().toISOString() : undefined,
    });
    showToast(`Badge progress set to ${newProgress}%`);
  };

  const handleUnlockAllBadges = () => {
    badges.forEach((b) => {
      updateBadgeAdmin(b.id, {
        unlocked: true,
        progress: 100,
        unlockedAt: new Date().toISOString(),
      });
    });
    showToast('Unlocked all badges for user!');
  };

  // If not logged in as Admin, show Password Gate
  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-12 px-4">
        <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-8 border border-white/40 dark:border-white/10 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 p-0.5 shadow-xl shadow-amber-500/20 mx-auto flex items-center justify-center text-white">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Admin Access Gate
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Enter the master authorization password to adjust badges, charts, and system settings.
            </p>
          </div>

          <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
            <div>
              <div className="relative">
                <Key className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  placeholder="Enter Admin Password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>
              {errorMsg && (
                <p className="text-[11px] text-rose-500 font-semibold mt-1 text-left">
                  {errorMsg}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-lg shadow-amber-500/25 hover:shadow-xl transition-all"
            >
              Unlock Admin Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  const themes: { id: AppTheme; name: string; color: string }[] = [
    { id: 'violet', name: 'Violet Glass (Default)', color: 'bg-purple-600' },
    { id: 'cyber', name: 'Midnight Cyber', color: 'bg-cyan-500' },
    { id: 'emerald', name: 'Forest Emerald', color: 'bg-emerald-500' },
    { id: 'amber', name: 'Sunset Amber', color: 'bg-amber-500' },
    { id: 'ocean', name: 'Oceanic Sapphire', color: 'bg-blue-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {successMsg && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-xl font-bold text-xs flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Admin Banner Header */}
      <div className="bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-purple-500/10 p-6 rounded-3xl border border-amber-500/30 backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Admin Control Center
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white uppercase tracking-wider">
                Authorized
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Authenticated Admin Session. Modify badges, charts, themes, and user state.
            </p>
          </div>
        </div>

        <button
          onClick={adminLogout}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all"
        >
          Exit Admin Mode
        </button>
      </div>

      {/* Grid of Admin Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 1. Theme Customizer Panel */}
        <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl rounded-3xl p-6 border border-white/40 dark:border-white/10 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Global Page Themes
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Change visual theme and ambient gradients for all views.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {themes.map((t) => {
              const isActive = user.preferences?.theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setAppTheme(t.id);
                    showToast(`Active Theme set to ${t.name}`);
                  }}
                  className={`flex items-center justify-between p-3 rounded-2xl border text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-purple-600 text-white border-purple-400 shadow-md shadow-purple-500/30'
                      : 'bg-white/40 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-white/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${t.color}`} />
                    <span>{t.name}</span>
                  </div>
                  {isActive && <Check className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Charts & Analytics Parameters Adjuster */}
        <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl rounded-3xl p-6 border border-white/40 dark:border-white/10 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <BarChart2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Adjust Charts & Study Stats
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Directly boost student study time, XP levels, and charts dataset.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                Add Focus Hours (Boost Chart Totals)
              </label>
              <div className="flex gap-2 mt-1">
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={bonusFocusHours}
                  onChange={(e) => setBonusFocusHours(Number(e.target.value))}
                  className="w-24 px-3 py-1.5 text-xs bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
                <button
                  onClick={handleAddFocusHours}
                  className="flex-1 py-1.5 px-3 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Apply Focus Boost & Update Charts
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-500">Current Focus Time:</span>{' '}
                <strong className="text-slate-900 dark:text-white font-mono">
                  {Math.floor(user.totalFocusMinutes / 60)} hrs {user.totalFocusMinutes % 60} mins
                </strong>
              </div>
              <div>
                <span className="text-slate-500">XP / Level:</span>{' '}
                <strong className="text-purple-600 dark:text-purple-400 font-mono">
                  {user.xp} XP (Lvl {user.level})
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* 3. User & Authorization Details Adjuster */}
        <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl rounded-3xl p-6 border border-white/40 dark:border-white/10 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Authorized User Identity
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Edit authorized Username (replaces Sarah across app), Email, Major.
              </p>
            </div>
          </div>

          <form onSubmit={handleApplyUserChanges} className="space-y-3 pt-2">
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                Authorized Username
              </label>
              <input
                type="text"
                value={editUsername}
                onChange={(e) => setEditUsername(e.target.value)}
                className="w-full mt-1 px-3 py-1.5 text-xs bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                User Email
              </label>
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="w-full mt-1 px-3 py-1.5 text-xs bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                  University
                </label>
                <input
                  type="text"
                  value={editUniversity}
                  onChange={(e) => setEditUniversity(e.target.value)}
                  className="w-full mt-1 px-3 py-1.5 text-xs bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                  Major
                </label>
                <input
                  type="text"
                  value={editMajor}
                  onChange={(e) => setEditMajor(e.target.value)}
                  className="w-full mt-1 px-3 py-1.5 text-xs bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors"
            >
              Save Identity Profile Changes
            </button>
          </form>
        </div>

      </div>

      {/* 5. Badges Manager Section */}
      <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl rounded-3xl p-6 border border-white/40 dark:border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Badges Management Engine
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Lock/Unlock badges, edit achievement progress %, award custom badges.
              </p>
            </div>
          </div>

          <button
            onClick={handleUnlockAllBadges}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-md hover:scale-105 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Unlock All Badges
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border transition-all ${
                b.unlocked
                  ? 'bg-amber-500/10 border-amber-500/30'
                  : 'bg-white/40 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                    {b.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                    {b.description}
                  </p>
                </div>
                <button
                  onClick={() => handleToggleBadgeUnlock(b.id, b.unlocked)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                    b.unlocked
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {b.unlocked ? 'Unlocked' : 'Locked'}
                </button>
              </div>

              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Progress</span>
                  <span className="font-bold font-mono">{b.progress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={b.progress}
                  onChange={(e) => handleUpdateBadgeProgress(b.id, Number(e.target.value))}
                  className="w-full accent-amber-500 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
