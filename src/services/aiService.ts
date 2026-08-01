import { Task, UserProfile, AIRecommendation, MotivationalQuote } from '../types';

export async function fetchAIMotivation(category?: string): Promise<MotivationalQuote> {
  try {
    const res = await fetch('/api/ai/motivation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category }),
    });
    if (!res.ok) throw new Error('Network error');
    return await res.json();
  } catch (err) {
    return {
      quote: "Discipline is choosing between what you want now and what you want most.",
      author: "Abraham Lincoln",
      category: category || "Discipline",
    };
  }
}

export async function fetchAIRecommendations(
  tasks: Task[],
  userProfile: UserProfile
): Promise<AIRecommendation[]> {
  try {
    const res = await fetch('/api/ai/recommendations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tasks, userProfile }),
    });
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    return data.recommendations || [];
  } catch (err) {
    return [
      {
        id: 'rec-default-1',
        type: 'priority',
        title: 'Complete High-Priority Mathematics Tasks',
        reason: 'Mathematics problem sets require deep uninterrupted focus.',
        actionableStep: 'Schedule a 45-minute focus session before 6:00 PM.',
        priority: 'high',
      },
      {
        id: 'rec-default-2',
        type: 'break',
        title: 'Schedule a 10-Minute Cognitive Break',
        reason: 'Taking brief micro-breaks improves information retention by up to 25%.',
        actionableStep: 'Step away from your screen after your next task.',
        priority: 'medium',
      },
    ];
  }
}

export async function fetchAISubtasks(
  title: string,
  subject?: string,
  description?: string
): Promise<string[]> {
  try {
    const res = await fetch('/api/ai/breakdown', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, subject, description }),
    });
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    return data.subtasks || [];
  } catch (err) {
    return [
      `Review lecture notes for ${title}`,
      `Outline key problem steps and formulas`,
      `Complete main exercise questions`,
      `Self-assess and review final solutions`,
    ];
  }
}

export async function fetchAIAssistantReply(
  message: string,
  contextTasks: Task[],
  userProfile: UserProfile
): Promise<string> {
  try {
    const res = await fetch('/api/ai/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, contextTasks, userProfile }),
    });
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    return data.reply;
  } catch (err) {
    return "To optimize your study session: 1. Identify your top priority task. 2. Turn off notifications. 3. Use 25-minute Pomodoro timers to stay laser-focused!";
  }
}
