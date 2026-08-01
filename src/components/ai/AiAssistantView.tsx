import React, { useState, useEffect } from 'react';
import { useApp } from '../../store/useStore';
import { fetchAIMotivation, fetchAIRecommendations, fetchAIAssistantReply } from '../../services/aiService';
import { MotivationalQuote, AIRecommendation } from '../../types';
import { Sparkles, Brain, Quote, RefreshCw, Send, Zap, BookOpen, Lightbulb, MessageSquare } from 'lucide-react';

export const AiAssistantView: React.FC = () => {
  const { tasks, user } = useApp();

  const [quoteCategory, setQuoteCategory] = useState('Discipline');
  const [quote, setQuote] = useState<MotivationalQuote>({
    quote: "A goal without a plan is just a wish.",
    author: "Antoine de Saint-Exupéry",
    category: "Discipline",
  });
  const [loadingQuote, setLoadingQuote] = useState(false);

  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([
    {
      id: "rec-initial-1",
      type: "priority",
      title: "Focus on Urgent High-Priority Tasks First",
      reason: "Tackling your highest priority task early builds cognitive momentum and prevents deadline anxiety.",
      actionableStep: "Allocate a 45-minute Pomodoro block to your most urgent task before starting lower priority work.",
      priority: "high",
    },
    {
      id: "rec-initial-2",
      type: "break",
      title: "Maintain 25/5 Pomodoro Rhythm",
      reason: "Continuous study without breaks reduces retention by up to 30%.",
      actionableStep: "Take a 5-minute hydration break every 25 minutes of focus.",
      priority: "medium",
    },
  ]);
  const [loadingRecs, setLoadingRecs] = useState(false);

  // AI Chat Assistant
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: `Hello ${user.name.split(' ')[0]}! I'm your AI Academic Productivity Assistant powered by Gemini 3.6. Ask me for study schedules, exam prep advice, or task prioritization strategies!`,
      time: 'Just now',
    },
  ]);
  const [isSendingChat, setIsSendingChat] = useState(false);

  // Initial load
  useEffect(() => {
    handleFetchQuote(quoteCategory);
    handleFetchRecs();
  }, []);

  const handleFetchQuote = async (cat: string) => {
    setLoadingQuote(true);
    try {
      const q = await fetchAIMotivation(cat);
      if (q?.quote) setQuote(q);
    } catch (e) {
      console.warn('Quote error', e);
    } finally {
      setLoadingQuote(false);
    }
  };

  const handleFetchRecs = async () => {
    setLoadingRecs(true);
    try {
      const recs = await fetchAIRecommendations(tasks, user);
      if (recs?.length) setRecommendations(recs);
    } catch (e) {
      console.warn('Recs error', e);
    } finally {
      setLoadingRecs(false);
    }
  };

  const handleSendChat = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isSendingChat) return;

    const userMsg = chatInput.trim();
    setChatInput('');

    const newMsgs = [
      ...messages,
      { sender: 'user' as const, text: userMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ];
    setMessages(newMsgs);
    setIsSendingChat(true);

    try {
      const replyText = await fetchAIAssistantReply(userMsg, tasks, user);
      setMessages([
        ...newMsgs,
        { sender: 'ai' as const, text: replyText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ]);
    } catch (err) {
      setMessages([
        ...newMsgs,
        { sender: 'ai' as const, text: "Focus on your top priority assignment for 25 minutes using the Pomodoro timer!", time: 'Just now' },
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  const categories = ['Discipline', 'Success', 'Learning', 'Growth', 'Focus'];

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div 
            className="w-9 h-9 rounded-2xl text-white flex items-center justify-center font-bold shadow-md"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              AI Productivity Assistant
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Powered by Gemini 3.6 AI to analyze your workload, inspire discipline, and optimize study strategies.
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column (6 cols): Motivational Quote & Recommendations */}
        <div className="lg:col-span-6 space-y-6">
          {/* Daily Motivational Quote Engine */}
          <div className="p-6 rounded-3xl bg-white/30 dark:bg-slate-900/30 backdrop-blur-xl border border-white/40 dark:border-white/10 relative overflow-hidden space-y-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Quote className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Dynamic Motivational Engine
                </h3>
              </div>
              <button
                onClick={() => handleFetchQuote(quoteCategory)}
                disabled={loadingQuote}
                className="p-2 rounded-xl hover:bg-white/40 dark:hover:bg-slate-800 transition-colors"
                style={{ color: 'var(--primary)' }}
                title="Generate New Quote"
              >
                <RefreshCw className={`w-4 h-4 ${loadingQuote ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* Category Selector */}
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setQuoteCategory(cat);
                    handleFetchQuote(cat);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    quoteCategory === cat
                      ? 'bg-[#6C4DF6] text-white shadow-xs'
                      : 'bg-white/40 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 border border-white/30 dark:border-white/10 backdrop-blur-xs'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="pt-2">
              <blockquote className="text-sm font-semibold italic text-slate-800 dark:text-purple-100 leading-relaxed font-serif">
                "{quote.quote}"
              </blockquote>
              <p className="mt-2 text-xs font-bold text-purple-700 dark:text-purple-300 text-right">
                — {quote.author} ({quote.category})
              </p>
            </div>
          </div>

          {/* AI Study Recommendations */}
          <div className="p-6 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-[#6C4DF6]" />
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  AI Task & Workload Insights
                </h3>
              </div>
              <button
                onClick={handleFetchRecs}
                disabled={loadingRecs}
                className="text-xs font-bold text-[#6C4DF6] hover:underline"
              >
                Refresh Analysis
              </button>
            </div>

            {loadingRecs ? (
              <div className="py-8 text-center text-xs text-slate-400 animate-pulse">
                Analyzing workload priorities...
              </div>
            ) : (
              <div className="space-y-3">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {rec.title}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 bg-purple-100/80 dark:bg-purple-900/60 px-2.5 py-0.5 rounded-full border border-purple-200/50">
                        {rec.type}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {rec.reason}
                    </p>

                    <div className="pt-2 border-t border-white/20 dark:border-white/10 flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-300">
                      <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>Actionable Step: {rec.actionableStep}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (6 cols): AI Student Chat Coach */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 flex flex-col justify-between h-[600px]">
          {/* Chat Header */}
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#6C4DF6]" />
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Academic AI Study Coach
              </h3>
              <p className="text-[11px] text-slate-400">Ask any question about exam prep, timetables, or study strategies.</p>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div 
                    className="w-8 h-8 rounded-xl text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs"
                    style={{ backgroundColor: 'var(--primary)' }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    m.sender === 'user'
                      ? 'text-white font-medium rounded-br-xs shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-xs'
                  }`}
                  style={m.sender === 'user' ? { backgroundColor: 'var(--primary)' } : {}}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  <span
                    className={`block mt-1.5 text-[10px] text-right ${
                      m.sender === 'user' ? 'text-white/80' : 'text-slate-400'
                    }`}
                  >
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
            {isSendingChat && (
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <Sparkles className="w-4 h-4 animate-spin" style={{ color: 'var(--primary)' }} />
                <span>AI Coach is formulating advice...</span>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendChat} className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              placeholder="e.g. How should I prepare for my Organic Chemistry exam?"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2"
            />
            <button
              type="submit"
              disabled={isSendingChat || !chatInput.trim()}
              className="p-2.5 rounded-xl text-white hover:opacity-90 transition-opacity disabled:opacity-50"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
