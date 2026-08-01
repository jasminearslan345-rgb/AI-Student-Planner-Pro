import React, { useState } from 'react';
import { useApp } from '../../store/useStore';
import { AppTheme } from '../../types';
import { MusicPlayer } from './MusicPlayer';
import { DefaultAvatar } from './DefaultAvatar';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Flame,
  Award,
  Sparkles,
  LogOut,
  User,
  Calendar as CalendarIcon,
  X,
  ShieldCheck,
  Palette,
  Check
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    user,
    isAuthenticated,
    activeTab,
    setActiveTab,
    toggleDarkMode,
    toggleSound,
    setAppTheme,
    searchQuery,
    setSearchQuery,
    notifications,
    markNotificationRead,
    clearAllNotifications,
    logout,
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  // Dynamic greeting based on current time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-white/50 dark:bg-slate-900/60 backdrop-blur-xl border-b border-white/30 dark:border-white/10 shadow-sm shadow-purple-900/5 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Branding & Greeting */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6C4DF6] to-[#7C3AED] p-0.5 shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform flex items-center justify-center text-white font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-base bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] bg-clip-text text-transparent">
                Study Planner
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded ml-1.5 border border-purple-200 dark:border-purple-800">
                PRO
              </span>
            </div>
          </button>

          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800">
              <div className="text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  {getGreeting()},{' '}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {user.username || user.name} 👋
                </span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <CalendarIcon className="w-3.5 h-3.5 text-purple-500" />
                {formattedDate}
              </div>
            </div>
          )}
        </div>

        {/* Center: Search Bar */}
        {isAuthenticated && activeTab !== 'landing' && (
          <div className="flex-1 max-w-md mx-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search tasks, subjects, deadlines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs sm:text-sm bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/40 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]/40 focus:border-[#6C4DF6] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Right Controls & Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isAuthenticated && (
            <>
              {/* Music Player Synthesizer */}
              <MusicPlayer />

              {/* Gamification Streak & XP Pill */}
              <button
                onClick={() => setActiveTab('gamification')}
                className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 dark:from-amber-500/20 dark:to-orange-500/20 border border-amber-200 dark:border-amber-800/50 hover:border-amber-400 transition-all text-xs font-semibold text-amber-700 dark:text-amber-300 shadow-xs"
                title="View Badges & Streaks"
              >
                <div className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
                  <span>{user.streak} Days</span>
                </div>
                <span className="text-amber-300 dark:text-amber-700">|</span>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>Lvl {user.level}</span>
                </div>
              </button>

              {/* Sound Toggle */}
              <button
                onClick={toggleSound}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title={user.preferences?.soundEnabled ? 'Disable Sound Effects' : 'Enable Sound Effects'}
              >
                {user.preferences?.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </>
          )}

          {/* Light/Dark Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Light/Dark Theme"
          >
            {user.preferences?.darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Color Palette Theme Picker */}
          <div className="relative">
            <button
              onClick={() => {
                setShowThemeMenu(!showThemeMenu);
                setShowNotifications(false);
                setShowProfileMenu(false);
              }}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
              title="Change Color Theme"
            >
              <Palette className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </button>

            {showThemeMenu && (
              <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 px-1 uppercase tracking-wider">
                  Color Theme
                </h4>
                <div className="space-y-1">
                  {[
                    { id: 'violet', name: 'Royal Violet', color: '#6C4DF6' },
                    { id: 'cyber', name: 'Cyber Neon', color: '#06B6D4' },
                    { id: 'emerald', name: 'Emerald Focus', color: '#10B981' },
                    { id: 'amber', name: 'Amber Sunset', color: '#F59E0B' },
                    { id: 'ocean', name: 'Deep Ocean', color: '#2563EB' },
                  ].map((t) => {
                    const isSelected = (user.preferences?.theme || 'violet') === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          setAppTheme(t.id as AppTheme);
                          setShowThemeMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                          isSelected
                            ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-3.5 h-3.5 rounded-full shadow-sm ring-1 ring-black/10"
                            style={{ backgroundColor: t.color }}
                          />
                          <span>{t.name}</span>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {isAuthenticated ? (
            <>
              {/* Notifications Center */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900 animate-ping" />
                  )}
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
                  )}
                </button>

                {/* Notifications Popover Drawer */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-[#6C4DF6]" />
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                          Notifications
                        </h4>
                        {unreadCount > 0 && (
                          <span className="bg-purple-100 text-[#6C4DF6] text-xs font-bold px-2 py-0.5 rounded-full">
                            {unreadCount} new
                          </span>
                        )}
                      </div>
                      <button
                        onClick={clearAllNotifications}
                        className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-medium"
                      >
                        Clear All
                      </button>
                    </div>

                    <div className="mt-3 max-h-72 overflow-y-auto space-y-2 pr-1">
                      {notifications.length === 0 ? (
                        <div className="text-center py-6 text-xs text-slate-400">
                          No notifications yet. Stay focused!
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => markNotificationRead(n.id)}
                            className={`p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                              n.read
                                ? 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                                : 'bg-purple-50/70 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-slate-900 dark:text-white'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-semibold text-slate-900 dark:text-white">
                                {n.title}
                              </span>
                              {!n.read && (
                                <span className="w-2 h-2 rounded-full bg-[#6C4DF6] flex-shrink-0 mt-1" />
                              )}
                            </div>
                            <p className="mt-1 text-slate-500 dark:text-slate-400 leading-relaxed">
                              {n.message}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-purple-500/40 transition-all focus:outline-none"
                  title="Profile Menu"
                >
                  <DefaultAvatar className="w-8 h-8" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50">
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-sm text-slate-900 dark:text-white truncate">
                        {user.username || user.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {user.email}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setActiveTab('gamification');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-purple-600" />
                      Student Profile & Badges
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('admin');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/50 flex items-center gap-2 font-bold"
                    >
                      <ShieldCheck className="w-4 h-4 text-amber-500" />
                      Admin Panel
                    </button>

                    <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                    <button
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] text-white shadow-md shadow-purple-500/25 hover:shadow-lg transition-all"
            >
              Get Started
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

