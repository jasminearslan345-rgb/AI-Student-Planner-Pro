import React, { useState } from 'react';
import { useApp } from '../../store/useStore';
import { Sparkles, Eye, EyeOff, Lock, Mail, User, CheckCircle, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
  const { login, register } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  // Form fields
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Validation errors & feedback
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!username.trim()) {
      errs.username = 'Please enter your Username.';
    }
    if (!email || !email.includes('@')) {
      errs.email = 'Please enter a valid student email address.';
    }
    if (!password || password.length < 4) {
      errs.password = 'Password must be at least 4 characters.';
    }
    if (mode === 'register') {
      if (password !== confirmPassword) {
        errs.confirmPassword = 'Passwords do not match.';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (mode === 'login') {
      login(email, username, username);
    } else {
      register(username, email, username);
    }
    onClose();
  };

  const handleDemoLogin = () => {
    login('alex.scholar@university.edu', 'Alex_Scholar', 'Alex_Scholar');
    onClose();
  };

  const handleForgotPassword = () => {
    setToastMessage('Password reset link sent to your email address!');
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-2xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/40 dark:border-white/10 p-6 sm:p-8">
        {/* Header Branding */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#6C4DF6] to-[#7C3AED] text-white shadow-lg shadow-purple-500/30 mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {mode === 'login' ? 'Student Authorization' : 'Create Student Account'}
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {mode === 'login'
              ? 'Authorization is required to enter the AI Study Planner.'
              : 'Register your username & email to access all study features.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/20 dark:border-white/10 p-1 mb-6">
          <button
            onClick={() => {
              setMode('login');
              setErrors({});
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === 'login'
                ? 'bg-[#6C4DF6] text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setMode('register');
              setErrors({});
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === 'register'
                ? 'bg-[#6C4DF6] text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        {toastMessage && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500" />
            <span>{toastMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="e.g. Alex_Scholar"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
                required
              />
            </div>
            {errors.username && (
              <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.username}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                placeholder="student@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
                required
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-2 text-xs sm:text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.password}
              </p>
            )}
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {mode === 'login' && (
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#6C4DF6] focus:ring-[#6C4DF6]"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[#6C4DF6] font-semibold hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            <span>{mode === 'login' ? 'Authorize & Enter' : 'Create & Authorize Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/20 dark:border-white/10 text-center">
          <p className="text-xs text-slate-400 mb-3">Or instant 1-click authorization demo:</p>
          <button
            onClick={handleDemoLogin}
            className="w-full py-2.5 rounded-xl border border-purple-300/50 dark:border-purple-800/50 bg-purple-500/10 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-bold text-xs hover:bg-purple-500/20 transition-colors flex items-center justify-center gap-2 backdrop-blur-xs"
          >
            <Sparkles className="w-4 h-4" />
            <span>Authorize as Demo Student (Alex_Scholar)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

