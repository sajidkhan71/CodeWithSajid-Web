import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Lazy Gemini AI initialization helper
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// AI Generation endpoint for CodeWithSajid AI Tools
app.post("/api/ai/generate", async (req, res) => {
  try {
    const { tool, prompt, code, language, level } = req.body || {};

    const ai = getGeminiAI();

    let systemInstruction = "You are CodeWithSajid's elite AI Coding Assistant. Provide concise, high-quality, production-ready response with clean markdown formatting and copyable code blocks.";
    let userPrompt = "";

    switch (tool) {
      case "generator":
        userPrompt = `Generate clean, modern, production-grade ${language || "JavaScript"} code for the following specification:\n\nSpecification: ${prompt}\n\nInclude brief inline comments explaining key logic.`;
        break;
      case "bugfinder":
        userPrompt = `Analyze the following code for bugs, performance issues, security vulnerabilities, and code smells. Provide:
1. Identified Issues (bullet points)
2. Refactored & Fixed Code (${language || "JavaScript"})
3. Best Practices Explanation\n\nCode to analyze:\n\`\`\`${language || "javascript"}\n${code}\n\`\`\``;
        break;
      case "explainer":
        userPrompt = `Explain the following code snippet step-by-step in clear, easy-to-understand terms for a developer:\n\n\`\`\`${language || "javascript"}\n${code}\n\`\`\``;
        break;
      case "synthesizer":
        userPrompt = `Generate a comprehensive project architecture blueprint for a ${level || "intermediate"} developer looking to build a portfolio project around: "${prompt}". Include:
- Project Name & Core Concept
- Recommended Tech Stack
- Step-by-Step Architecture Roadmap
- Bonus Key Features to Stand Out`;
        break;
      default:
        userPrompt = prompt || "Provide a quick coding tip for modern web development.";
    }

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: userPrompt,
          config: {
            systemInstruction,
            temperature: 0.3,
          }
        });

        if (response.text) {
          return res.json({ success: true, result: response.text });
        }
      } catch (geminiErr: any) {
        console.warn("Gemini API call failed, using intelligent fallback response:", geminiErr?.message || geminiErr);
      }
    }

    // Intelligent fallback response when API key is missing or call fails
    let fallbackText = "";
      if (tool === "generator") {
        fallbackText = `\`\`\`${language === 'python' ? 'python' : 'javascript'}
// [CodeWithSajid AI Engine - Simulated Generation]
// Prompt: ${prompt || 'Custom Interactive Widget'}

async function initializeCyberModule() {
  console.log("⚡ Initializing futuristic module for: ${prompt || 'CodeWithSajid'}...");
  
  const state = {
    status: 'ACTIVE',
    timestamp: new Date().toISOString(),
    metrics: { efficiency: '99.8%', latency: '12ms' }
  };

  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    return { ...state, systemStatus: data.status };
  } catch (error) {
    console.error("System warning:", error);
    return state;
  }
}

// Execute module initialization
initializeCyberModule().then(res => console.log("🚀 Module Status:", res));
\`\`\`

*Note: Add your GEMINI_API_KEY in Environment Settings to unlock full real-time Gemini LLM inference!*`;
      } else if (tool === "bugfinder") {
        fallbackText = `### 🔍 AI Code Review & Bug Audit

#### 1. Identified Optimization Points
- **Potential Unhandled Promise Rejection**: Ensure try/catch or .catch() handles network failures.
- **Variable Scope Scope**: Prefer \`const\` / \`let\` over un-scoped references.
- **Performance**: Consider memoization for repeated array transformations.

#### 2. Refactored Code
\`\`\`${language || 'javascript'}
// Fixed & Optimized Version
export async function processDataSafely(inputData) {
  if (!inputData || !Array.isArray(inputData)) {
    throw new TypeError("Expected non-empty array for inputData");
  }

  // Optimized pipeline using native ES2022 array methods
  return inputData
    .filter(item => Boolean(item && item.active))
    .map(item => ({
      ...item,
      processedAt: Date.now(),
      score: Math.round(item.val * 1.15)
    }));
}
\`\`\`

#### 3. Key Takeaway
Always sanitize input types prior to array iterations to prevent runtime TypeError crashes.`;
      } else if (tool === "explainer") {
        fallbackText = `### 🧠 Step-by-Step Code Breakdown

1. **Module Import & Setup**: Imports essential dependencies and defines strict typed parameters.
2. **Asynchronous Handshake**: Initiates a non-blocking Promise that fetches server health metrics.
3. **Error Handling**: Wraps execution in a robust try/catch block to prevent runtime crashes.
4. **State Transformation**: Merges operational metadata with fresh system response object.

*Tip: Connect your Gemini API Key in the settings panel to generate custom explanations for any codebase!*`;
      } else {
        fallbackText = `### 🚀 Project Blueprint: CyberMetrics AI Dashboard

#### 🛠️ Recommended Tech Stack
- **Frontend**: HTML5, Tailwind CSS v4, Vanilla TypeScript, Canvas API
- **Backend**: Node.js + Express
- **AI Integration**: Gemini 2.5 Flash API via \`@google/genai\`
- **Database**: PostgreSQL / Firestore

#### 🗺️ Milestone Roadmap
1. **Phase 1**: Design high-contrast dark theme with glowing neon accents.
2. **Phase 2**: Implement real-time WebSocket / SSE stats feed.
3. **Phase 3**: Connect Gemini API for automated code analysis & suggestions.
4. **Phase 4**: Deploy to Cloud Run / Vercel with automated CI/CD pipeline.`;
      }

    return res.json({ success: true, result: fallbackText, note: "Fallback response generated (Set GEMINI_API_KEY for live AI)" });
  } catch (err: any) {
    console.error("Error in AI tool backend:", err);
    res.status(500).json({ success: false, error: err.message || "Failed to process AI request" });
  }
});

// Contact form endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "Please complete all required fields." });
  }
  console.log(`[Contact Form Submission] From: ${name} <${email}> - Subject: ${subject}`);
  return res.json({ success: true, message: "Thank you! Your message has been received. Sajid will get back to you shortly." });
});

// Health check route
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "CodeWithSajid", timestamp: new Date().toISOString() });
});

// Vite server configuration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CodeWithSajid Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
