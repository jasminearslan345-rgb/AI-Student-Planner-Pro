import React, { useState } from 'react';
import { useApp } from '../../store/useStore';
import {
  Sparkles,
  CheckCircle2,
  Brain,
  BarChart3,
  Calendar,
  Flame,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  ChevronDown,
  Quote,
  Star,
  Zap,
  Clock,
  BookOpen
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveTab, login } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleLaunchDemo = () => {
    login('sarah.jenkins@stanford.edu', 'Sarah Jenkins');
    setActiveTab('dashboard');
  };

  const features = [
    {
      icon: CheckCircle2,
      title: 'Smart Task Management',
      description: 'Create, update, organize, and decompose complex study tasks into bite-sized subtasks using AI.',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: Zap,
      title: 'Priority & Deadline Control',
      description: 'Color-coded High, Medium, and Low priority tags keep urgent assignments top of mind.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: BarChart3,
      title: 'Progress Analytics',
      description: 'Visualize daily progress, subject time distribution, and weekly focus metrics with beautiful charts.',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Brain,
      title: 'AI Productivity Assistant',
      description: 'Powered by Gemini AI to generate customized study recommendations, motivational quotes, and study advice.',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Flame,
      title: 'Gamification & Streaks',
      description: 'Earn XP points, unlock achievement badges, and build unshakeable daily study habits.',
      color: 'from-rose-500 to-pink-600',
    },
    {
      icon: Clock,
      title: 'Pomodoro Focus Timer',
      description: 'Integrated focus timer with audio chimes and study session logging directly to your stats.',
      color: 'from-violet-500 to-[#6C4DF6]',
    },
  ];

  const testimonials = [
    {
      name: 'Alex Scholar',
      university: 'Stanford University (Computer Science)',
      initials: 'AS',
      feedback: 'This planner completely transformed how I prepare for exams. The AI sub-task generator breaks down complex problem sets into simple 15-minute steps!',
      rating: 5,
    },
    {
      name: 'Marcus Vance',
      university: 'MIT (Mechanical Engineering)',
      initials: 'MV',
      feedback: 'The subject time distribution charts made me realize I was over-studying physics and neglecting chemistry. My GPA jumped from 3.4 to 3.9!',
      rating: 5,
    },
    {
      name: 'Elena Rostova',
      university: 'Oxford University (Biochemistry)',
      initials: 'ER',
      feedback: 'The study streaks and achievement badges gamified my daily study routine. I have maintained a 42-day focus streak without burning out.',
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: 'How does local data storage work?',
      answer: 'Your study tasks, subjects, focus minutes, and badges are stored securely in your browser local storage. Data is instantly saved and remains available even when you close the tab.',
    },
    {
      question: 'What AI capabilities are included?',
      answer: 'AI Study Planner Pro uses Gemini AI to analyze your pending tasks and generate personalized study priority plans, decompose complex assignment titles into actionable sub-tasks, and generate daily motivational quotes.',
    },
    {
      question: 'Is the application responsive on mobile & tablet?',
      answer: 'Yes! The interface is desktop-optimized and fully responsive on mobile smartphones and tablets with touch-friendly controls and bottom navigation.',
    },
    {
      question: 'Can I track focus hours with a Pomodoro timer?',
      answer: 'Absolutely. The platform features an integrated 25/5 Pomodoro timer with audio chimes and automatic XP logging for every completed study session.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white selection:bg-[#6C4DF6] selection:text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32">
        {/* Background glow graphics */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#6C4DF6]/20 via-[#7C3AED]/15 to-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Core Quote Branding */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-[#6C4DF6] dark:text-purple-300 mb-6 shadow-xs">
            <Quote className="w-3.5 h-3.5 text-[#6C4DF6]" />
            <span>"A goal without a plan is just a wish." — Antoine de Saint-Exupéry</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Headline & Copy */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Plan Better.{' '}
                <span className="bg-gradient-to-r from-[#6C4DF6] via-[#7C3AED] to-indigo-500 bg-clip-text text-transparent">
                  Study Smarter.
                </span>{' '}
                Achieve More.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Transform your daily study routine into measurable success with AI-powered planning, smart productivity insights, focus analytics, and gamified progress tracking.
              </p>

              {/* Call to Actions */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={handleLaunchDemo}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-bold bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] text-white shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleLaunchDemo}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#6C4DF6]" />
                  <span>Launch Live Demo</span>
                </button>
              </div>

              {/* Key Highlights */}
              <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>No Credit Card Required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4 text-[#6C4DF6]" />
                  <span>Gemini AI Engine</span>
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-blue-500" />
                  <span>Mobile & Tablet Ready</span>
                </div>
              </div>
            </div>

            {/* Right Interactive SaaS Hero Illustration */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 p-4 rounded-3xl border border-purple-200/60 dark:border-purple-900/40 backdrop-blur-xl shadow-2xl">
                {/* Floating Productivity Card Mockup */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-200/80 dark:border-slate-800 space-y-4">
                  {/* Mockup Header */}
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-slate-400 ml-2">AI Planner Dashboard</span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                      Streak: 7 Days 🔥
                    </span>
                  </div>

                  {/* Active Task Sample */}
                  <div className="p-3.5 rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/60 px-2 py-0.5 rounded-md">
                          Mathematics
                        </span>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white mt-1.5">
                          Calculus III Problem Set 4
                        </h4>
                      </div>
                      <span className="text-[10px] font-bold text-rose-600 bg-rose-100 dark:bg-rose-950 px-2 py-0.5 rounded-full">
                        High Priority
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Review Chapter 14 theorems</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Stokes Theorem problems 1-6</span>
                      </div>
                    </div>
                  </div>

                  {/* KPI Mini Bar */}
                  <div className="grid grid-cols-3 gap-2 text-center pt-2">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <p className="text-[10px] text-slate-400 font-medium">Completed</p>
                      <p className="font-extrabold text-sm text-slate-900 dark:text-white">85%</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <p className="text-[10px] text-slate-400 font-medium">Focus Hours</p>
                      <p className="font-extrabold text-sm text-[#6C4DF6]">12.5h</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <p className="text-[10px] text-slate-400 font-medium">AI Score</p>
                      <p className="font-extrabold text-sm text-emerald-500">94/100</p>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3 animate-pulse">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center font-bold">
                    🏆
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Milestone</p>
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white">Productivity Master</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase Section */}
      <section className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6C4DF6]">
              Engineered for Academic Excellence
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Everything You Need to Dominate Your Studies
            </p>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Designed with input from top university students to maximize retention, reduce study anxiety, and maintain daily discipline.
            </p>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-800 transition-all hover:shadow-xl group"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feat.color} text-white flex items-center justify-center shadow-lg mb-5 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-500">
              Trusted by Top Students
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Loved by Students at World-Class Universities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    "{t.feedback}"
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 border-2 border-purple-400 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {t.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.university}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6C4DF6]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
              Got Questions? We Have Answers.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-slate-900 dark:text-white"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-[#6C4DF6]' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200/40 dark:border-slate-800/40 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-slate-900 text-slate-400 border-t border-slate-800 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#6C4DF6] text-white flex items-center justify-center font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-white">AI Study Planner Pro</span>
          </div>

          <p>© {new Date().getFullYear()} AI Study Planner Pro. Built for Student Success.</p>

          <button
            onClick={handleLaunchDemo}
            className="text-purple-400 hover:text-purple-300 font-semibold"
          >
            Launch Dashboard →
          </button>
        </div>
      </footer>
    </div>
  );
};
