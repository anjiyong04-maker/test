import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazily initialize Gemini to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for generating custom copies
  app.post("/api/generate-copy", async (req, res) => {
    try {
      const { solutionName, audience, primaryValue, tone, customConcept } = req.body;
      
      const client = getGeminiClient();
      
      const systemInstruction = `You are an expert EdTech marketing strategist and landing page copywriter. 
Your job is to generate a fully custom Korean landing page copywriting pack AND a high-quality LLM system prompt that represents this configuration for our "Edu-Next AI" framework.

Tone of Voice selection guide:
- "empathetic": Warm, supportive, focused on human connection, relieving teacher stress, mental ease, student care. Uses polite respectful Korean Jondaetmal.
- "bold": Disruptive, high performance, breaking old classroom factory models, achievement focused, data/score acceleration. Highly confident and direct.
- "scholarly": Analytical, evidence-based, referencing pedagogical studies, statistics, hallucination checks, academic validity, board standards. Academic and highly credible.
- "practical": Straightforward, utility-focused, "get back home early", "no setup required", rapid onboarding, low-cost. Very relatable, simple, and action-oriented.

Target Audience description:
- "teachers": Focus on reducing administrative overhead, grading, lesson planning, burnout, back-to-student bonding.
- "administrators": Focus on school-level data consolidation, compliance, regional inequality containment, budget viability.
- "parents": Focus on student safety, custom learning trajectories, low stress, emotional well-being, high trust.
- "startups": Focus on technical integrations, sandbox API deployment, speed, fast validation, evidence-backed sales hooks.

You must reply with a valid JSON that strictly adheres to the requested schema. Ensure the response matches the selected Tone and Audience perfectly. Translate custom concepts nicely in high-quality Korean. Make all copy engaging, professional, and visually compelling.`;

      const userPrompt = `Generate a landing page copy and prompt for:
- Solution Name: ${solutionName || "에듀-넥스트 AI (Edu-Next AI)"}
- Target Audience: ${audience}
- Primary Value Prop: ${primaryValue}
- Selected Tone: ${tone}
- Custom Concept: ${customConcept || "None specified"}

Build the prompt so that any generic LLM can use it to recreate this landing page structure. Write the 'generatedPrompt' field in Korean as a Markdown formatted string. Write all other copywriting fields in compelling, clean Korean.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              heroTitle: { type: Type.STRING, description: "Main landing page hero header in Korean (under 50 chars)" },
              heroSubtitle: { type: Type.STRING, description: "Sub-header in Korean explaining how the solution frees up teachers or simplifies logistics" },
              ctaText: { type: Type.STRING, description: "Action-driven button copy in Korean" },
              problemTitle: { type: Type.STRING, description: "Section header for the agitation section" },
              problems: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING, description: "Problem short title" },
                    description: { type: Type.STRING, description: "Problem description emphasizing current pain" },
                    stat: { type: Type.STRING, description: "A realistic metric or visual stat, e.g. '82%', '주 15시간', '1:多'" },
                    icon: { type: Type.STRING, description: "One of: FileSpreadsheet, Users, AlertCircle, Clock" }
                  },
                  required: ["id", "title", "description", "stat", "icon"]
                }
              },
              solutionTitle: { type: Type.STRING, description: "Section header for core values / solutions" },
              solutions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    badge: { type: Type.STRING, description: "Key capability label, e.g. '교사 해방', '맞춤화', '무결성'" },
                    title: { type: Type.STRING, description: "Value proposition title in Korean" },
                    description: { type: Type.STRING, description: "Extended value descriptor" },
                    highlight: { type: Type.STRING, description: "One-sentence highlighted benefit or metric" },
                    interactiveType: { type: Type.STRING, description: "Must be one of: student-adaptive, teacher-coach, safety-control, equity-access" }
                  },
                  required: ["id", "badge", "title", "description", "highlight", "interactiveType"]
                }
              },
              sandboxTitle: { type: Type.STRING, description: "Interactive Sandbox header" },
              sandboxDescription: { type: Type.STRING, description: "Brief overview of ease of onboarding" },
              sandboxSteps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    step: { type: Type.STRING, description: "Step number, e.g. '01단계'" },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    timeframe: { type: Type.STRING, description: "Onboarding duration, e.g., '3분 소요', '즉시 가능'" }
                  },
                  required: ["step", "title", "description", "timeframe"]
                }
              },
              trustTitle: { type: Type.STRING, description: "Trust building section title" },
              evidenceStat: { type: Type.STRING, description: "A highly prominent stat proof, e.g., '98.7%', 'p < 0.01', '4.8/5'" },
              evidenceLabel: { type: Type.STRING, description: "A brief verification label, e.g. '성공 보정률', '학술 검증치'" },
              generatedPrompt: { type: Type.STRING, description: "A beautifully structured system prompt in Korean as markdown, incorporating the exact parameters selected" }
            },
            required: [
              "heroTitle", "heroSubtitle", "ctaText", "problemTitle", "problems", 
              "solutionTitle", "solutions", "sandboxTitle", "sandboxDescription", 
              "sandboxSteps", "trustTitle", "evidenceStat", "evidenceLabel", "generatedPrompt"
            ]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini API");
      }

      res.json(JSON.parse(responseText));
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // Serve static files in production, use Vite middleware in development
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
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
