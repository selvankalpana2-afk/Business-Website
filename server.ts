import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  selectedService: string;
  budget: string;
  details: string;
  createdAt: string;
  aiProposal?: string;
  aiTimeline?: string;
}

// Global in-memory storage for client inquires during current session
const inquiries: Inquiry[] = [
  {
    id: "demo-1",
    name: "Catherine Vance",
    email: "c.vance@nexustech.io",
    company: "Nexus Technologies",
    selectedService: "Cloud Architecture",
    budget: "$25,000 - $50,000",
    details: "Looking to migrate our legacy microservices from on-premise to a secure multi-region GCP setup with automated CI/CD.",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    aiProposal: "Nexus Technologies will leverage Google Cloud Platform (GCP) and Terraform for multi-region High Availability. We'll deploy highly resilient Google Kubernetes Engine (GKE) clusters integrated with Cloud Cloud Armor, backed by a Cloud SQL (PostgreSQL) cluster with cross-region read-replicas. Standardizing container builds via Cloud Build and Artifact Registry establishes a safe, fully compliant deployment pipeline.",
    aiTimeline: "Deployment within 6 - 8 weeks. Phase 1: Ingestion & IAM setup (Wk 1-2). Phase 2: Compute orchestration & Storage replication Setup (Wk 3-5). Phase 3: Stress-testing, CI/CD audits, and seamless cutover (Wk 6-8)."
  }
];

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper function to lazily initialize the Gemini API client safely
function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY env variable is not configured or uses placeholder value.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Retrieve inquiries lists
app.get("/api/inquiries", (req, res) => {
  res.json(inquiries);
});

// Create inquiry & fetch customized AI recommendation
app.post("/api/inquiries", async (req, res) => {
  try {
    const { name, email, company, selectedService, budget, details } = req.body;
    if (!name || !email || !selectedService || !details) {
      return res.status(400).json({ error: "Missing required fields: name, email, selectedService, details" });
    }

    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      name,
      email,
      company: company || "Freelance / Self",
      selectedService,
      budget: budget || "Not specified",
      details,
      createdAt: new Date().toISOString()
    };

    const ai = getGeminiClient();
    if (ai) {
      try {
        const prompt = `You are the lead engineering & business strategy reviewer for Aura Digital Agency.
We received a consultation inquiry from ${name} of company "${company || "Independent"}".
Interested Service: ${selectedService}
Project Budget: ${budget || "Competitive Appraisal Requested"}
Core Client Requirements & Challenge:
"""
${details}
"""

Please formulate a highly professional, concrete architectural plan and project recommendation for this client in exactly 2 short paragraphs suitable for immediate business presentation. Avoid generic jargon; give real technical advice tailored to their stack description or industry.
Also, provide a proposed project timeline & milestone structure (e.g. 4-6 weeks breakdown) in 1 short paragraph.

Return your response in a raw plain text formatting (no markdown asterisk headings, no Markdown triple backticks, just straight text blocks) with EXACTLY two segments separated by the delimiter marker [TIMELINE_BREAK]:
[PROPOSAL]
<Insert the 2 paragraphs of customized technical architectural plan here>
[TIMELINE_BREAK]
<Insert the short timeline breakdown paragraph here>`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
        });

        const outputText = response.text || "";
        const parts = outputText.split("[TIMELINE_BREAK]");
        
        let proposal = parts[0]?.replace("[PROPOSAL]", "").trim();
        let timeline = parts[1]?.trim();

        if (!proposal) {
          proposal = `Thank you for reaching out regarding ${selectedService}. Our engineering squad will review your technical requests detailing: "${details.slice(0, 80)}...". We suggest utilizing a robust TypeScript cloud ecosystem to maximize speed and stability.`;
        }
        if (!timeline) {
          timeline = "Standard execution roadmap spans 4 to 6 weeks. Core execution stages cover requirements definition, infrastructure rollout, automated audit compliance checks, and final deployment oversight.";
        }

        newInquiry.aiProposal = proposal;
        newInquiry.aiTimeline = timeline;
      } catch (gemError: any) {
        console.error("Gemini processing error:", gemError);
        newInquiry.aiProposal = "Our automated AI proposal service is temporarily offline, but our expert human consulting squad has received your request and will contact you directly within 4 business hours.";
        newInquiry.aiTimeline = "Standard onboarding and scoping validation takes 2-3 business days.";
      }
    } else {
      // Fallback response if API key is not configured
      newInquiry.aiProposal = `Thank you for choosing Aura Digital Agency. For your "${selectedService}" request, we recommend building a modular microservices platform with strict decoupled architecture. This ensures highly scalable components that grow directly alongside your active traffic requirements.`;
      newInquiry.aiTimeline = "Development lifecycle spans approximately 6 weeks: Phase 1 (Product specification - Wk 1), Phase 2 (Modular sprint engineering - Wk 2-4), Phase 3 (QA, validation, deployment validation - Wk 5-6).";
    }

    inquiries.push(newInquiry);
    res.status(201).json({ success: true, inquiry: newInquiry });
  } catch (err: any) {
    console.error("Inquiry logging error:", err);
    res.status(500).json({ error: "Failed to submit inquiry template due to server-side error" });
  }
});

// Interactive AI Business Consultant chat route
app.post("/api/consult", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        reply: "Hello! I am Aura's Smart AI Business Consultant. The server key is not loaded yet, but general onboarding information is available: We specialize in Digital Engineering, secure Cloud Architecture migrations, custom automation, and AI integrations. We typically operate within budget ranges of $10,000 to $150,000. How can we make your digital roadmap standard spectacular?"
      });
    }

    const systemInstruction = `You are Aura's Senior Business & AI Architect Consultant. 
Your tone is professional, sophisticated, and direct. You are welcoming, supportive, and helpful.
Answer prospective client questions detailing Aura's technical capabilities:
1. "Digital Platform Engineering": React, TypeScript, Node.js, Next.js, and extreme high-fidelity UI design.
2. "Enterprise Cloud": Automated Terraform architectures, secure container platforms (GCP Cloud Run, GKE, AWS EKS), strict security compliance audits.
3. "AI & Integrations": Designing enterprise AI tools, custom data pipelines, semantic search engines, agentic automation systems.
4. "Engagement Rules": Projects generally range from $10k - $150k. Typical timelines are 4 to 12 weeks. We sign strict client-confidentiality NDAs automatically up-front.

Keep answers concise, direct, formatting them with elegant readability (use crisp bullet points if describing details, keep paragraphs clear and short). Under all circumstances under 250 words.`;

    const chatHistory = (history || []).map((msg: { role: string; text: string }) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Generate response using chat
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: chatHistory
    });

    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text || "I apologize, but my core analysis systems are updating. Let me record your contact information and I will match it with our architectural directors." });
  } catch (err: any) {
    console.error("Consultation chat error:", err);
    res.status(500).json({ error: "Failed to communicate with AI Business Advisor" });
  }
});

// Vite Middleware implementation
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started and running on http://0.0.0.0:${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start custom server:", error);
});
