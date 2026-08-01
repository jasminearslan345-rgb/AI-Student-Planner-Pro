import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    geminiConfigured: !!process.env.GEMINI_API_KEY,
  });
});

// AI Motivation Endpoint
app.post("/api/ai/motivation", async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        quote: "Discipline is choosing between what you want now and what you want most.",
        author: "Abraham Lincoln",
        category: "Discipline",
      });
    }

    const category = req.body?.category || "learning and academic achievement";
    const prompt = `Generate a single short, powerful motivational quote for a student focusing on ${category}. Output valid JSON with keys: "quote", "author", "category".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quote: { type: Type.STRING },
            author: { type: Type.STRING },
            category: { type: Type.STRING },
          },
          required: ["quote", "author", "category"],
        },
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return res.json(data);
    }

    return res.json({
      quote: "Success is the sum of small efforts, repeated day in and day out.",
      author: "Robert Collier",
      category: "Success",
    });
  } catch (err: any) {
    console.warn("AI Motivation notice: using high-quality fallback quote.");
    const fallbacks: Record<string, { quote: string; author: string }> = {
      Discipline: { quote: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
      Success: { quote: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
      Learning: { quote: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
      Growth: { quote: "The mind is not a vessel to be filled, but a fire to be kindled.", author: "Plutarch" },
      Focus: { quote: "Concentrate all your thoughts upon the work in hand. The sun's rays do not burn until brought to a focus.", author: "Alexander Graham Bell" },
    };
    const reqCategory = req.body?.category || "Discipline";
    const chosen = fallbacks[reqCategory] || fallbacks.Discipline;
    res.json({
      quote: chosen.quote,
      author: chosen.author,
      category: reqCategory,
    });
  }
});

// AI Study Recommendations Endpoint
app.post("/api/ai/recommendations", async (req, res) => {
  const { tasks, userProfile } = req.body || {};

  const getFallbackRecs = () => {
    const highPriorityTasks = Array.isArray(tasks) ? tasks.filter((t: any) => t.priority === "high" && t.status !== "completed") : [];
    const urgentTask = highPriorityTasks[0]?.title || "high-priority assignments";

    return [
      {
        id: "rec-1",
        type: "priority",
        title: `Focus on ${urgentTask} First`,
        reason: "Tackling your highest priority task early builds cognitive momentum and prevents deadline anxiety.",
        actionableStep: "Block out a 45-minute distraction-free Pomodoro session right now.",
        priority: "high",
      },
      {
        id: "rec-2",
        type: "break",
        title: "Maintain 25/5 Pomodoro Rhythm",
        reason: "Studying for long stretches without brief rest periods degrades memory consolidation by up to 30%.",
        actionableStep: "Take a 5-minute hydration and stretch break after every 25 minutes of deep work.",
        priority: "medium",
      },
      {
        id: "rec-3",
        type: "technique",
        title: "Utilize Active Recall & Feynman Technique",
        reason: "Passively re-reading notes is inefficient compared to explaining key concepts in your own words.",
        actionableStep: "Write down 3 core summary points from memory after finishing each study section.",
        priority: "medium",
      },
    ];
  };

  try {
    const ai = getGeminiClient();

    if (!ai || !tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return res.json({ recommendations: getFallbackRecs() });
    }

    const prompt = `Analyze this list of student study tasks and generate 3 personalized study recommendations:
Tasks: ${JSON.stringify(tasks.slice(0, 10).map((t: any) => ({ title: t.title, subject: t.subject, priority: t.priority, deadline: t.deadline, status: t.status })))}
Student Name: ${userProfile?.name || "Student"}

Return a JSON object with a key "recommendations" containing an array of objects. Each recommendation must have:
- id: string
- type: one of ["priority", "break", "schedule", "technique"]
- title: concise title
- reason: clear analytical explanation
- actionableStep: concrete action step
- priority: "high", "medium", or "low"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { type: Type.STRING },
                  title: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  actionableStep: { type: Type.STRING },
                  priority: { type: Type.STRING },
                },
                required: ["id", "type", "title", "reason", "actionableStep", "priority"],
              },
            },
          },
          required: ["recommendations"],
        },
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      if (Array.isArray(data.recommendations) && data.recommendations.length > 0) {
        return res.json(data);
      }
    }

    res.json({ recommendations: getFallbackRecs() });
  } catch (err: any) {
    console.warn("AI Recommendations notice: using smart fallback recommendations.");
    res.json({ recommendations: getFallbackRecs() });
  }
});

// AI Sub-task Breakdown Endpoint
app.post("/api/ai/breakdown", async (req, res) => {
  const { title, subject, description } = req.body || {};

  const getFallbackSubtasks = () => [
    `Review syllabus guidelines & core formulas for ${title || "task"}`,
    `Gather reference materials and outline key problem sections`,
    `Execute core problem set questions or draft assignment content`,
    `Verify answers, format citations, and perform final review`,
  ];

  try {
    const ai = getGeminiClient();

    if (!ai || !title) {
      return res.json({ subtasks: getFallbackSubtasks() });
    }

    const prompt = `Decompose this academic study task into 3 to 5 logical subtasks:
Task Title: "${title}"
Subject: "${subject || "General"}"
Description: "${description || ""}"

Return JSON array of subtask strings under key "subtasks".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["subtasks"],
        },
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      if (Array.isArray(data.subtasks) && data.subtasks.length > 0) {
        return res.json(data);
      }
    }

    res.json({ subtasks: getFallbackSubtasks() });
  } catch (err: any) {
    console.warn("AI Sub-task breakdown notice: using fallback breakdown.");
    res.json({ subtasks: getFallbackSubtasks() });
  }
});

// AI Study Assistant Chat / Strategy Endpoint
app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { message, contextTasks, userProfile } = req.body || {};
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        reply: `Here is a study strategy from your AI Assistant: Break your work into 25-minute Pomodoro sessions. Focus on your highest priority task, eliminate notifications, and use active recall!`,
      });
    }

    const systemInstruction = `You are AI Study Planner Pro's expert academic productivity coach. Your tone is supportive, encouraging, disciplined, and practical. Offer actionable study techniques (Feynman technique, active recall, spaced repetition, Pomodoro schedule, priority matrices). Keep answers well-structured with short bullet points. Student Name: ${userProfile?.name || "Student"}.`;

    const userPrompt = `Student question: "${message}". Context: User has ${contextTasks?.length || 0} active study tasks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
      },
    });

    res.json({
      reply: response.text || "Focus on one high-priority task at a time and take regular breaks to optimize learning retention!",
    });
  } catch (err: any) {
    console.warn("AI Assistant Chat notice: using fallback response.");
    res.json({
      reply: "Here is an instant study tip: 1. Identify your single highest priority assignment. 2. Set a 25-minute Pomodoro timer. 3. Turn off phone notifications until the timer finishes!",
    });
  }
});

// Vite Middleware for Development / Static serving for Production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Study Planner Pro Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
