import { useState, useRef, useEffect, FormEvent } from "react";
import { Send, Bot, User, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIConsultant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Greetings. I am Aura's Executive Digital Brain. I am programmed to map out custom cloud architectures, suggest specific technology integrations, explain our core engineering standards, or draft strategic roadmaps. What system scalability challenge can we solve today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorContext, setErrorContext] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new chats
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const triggerChat = async (promptText: string) => {
    if (!promptText.trim() || isLoading) return;

    setErrorContext(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsLoading(true);

    try {
      // Map prior messages into simple context structure
      const historyPayload = messages.slice(-5).map((m) => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: promptText, history: historyPayload })
      });

      if (!res.ok) {
        throw new Error("Server responded with a connection mismatch error.");
      }

      const data = await res.ok ? await res.json() : null;
      
      const replyMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: data?.reply || "I apologize, our corporate network routes are currently congested. Please submit your strategic details in the pilot contact deck below for comprehensive human analysis.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, replyMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorContext("Failed to sync client message. This usually occurs if the AI Studio environment is booting. Please submit direct contact deck parameters below.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggest = (prompt: string) => {
    triggerChat(prompt);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    triggerChat(inputVal);
  };

  return (
    <section id="consultant" className="py-20 md:py-28 bg-[#F4F4F1] border-b border-[#121212]/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Group - Left Column Offset Accent */}
        <div className="text-left border-l-2 border-[#121212] pl-6 md:pl-8 max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#121212]/50 block mb-2">
            Intelligence Engine // Live Advisor Portal
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#121212] uppercase leading-tight">
            Consult Our Artificial Core
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#121212]/70 italic font-serif">
            Select standard inquiries below or type a custom system dilemma. Our automated consultant queries live Gemini context to formulate compliant tech-stack configurations instantly.
          </p>
        </div>

        {/* Chat Wrapper - Flat Sharp Frame */}
        <div className="rounded-none border border-[#121212] shadow-none overflow-hidden bg-white">
          
          {/* Top Panel bar (Charcoal) */}
          <div className="bg-[#121212] px-6 py-4.5 flex items-center justify-between">
            <div className="flex items-center gap-3 text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-none border border-white/20 bg-white/10 text-white font-mono font-bold text-xs">
                AI
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] block text-white">
                  Senior Systems Brain Consultant
                </span>
                <span className="text-[9px] font-mono text-white/50 mt-0.5 block flex items-center gap-1.5 uppercase">
                  <span className="h-2 w-2 bg-emerald-400" />
                  Gemini SDK Node Connected
                </span>
              </div>
            </div>
          </div>

          {/* Dialog Stream */}
          <div
            ref={listRef}
            className="h-[380px] overflow-y-auto px-6 py-8 space-y-6 bg-[#F4F4F1]/30 border-b border-[#121212]/10"
          >
            {messages.map((m) => {
              const isAssistant = m.role === "assistant";
              return (
                <div
                  key={m.id}
                  className={`flex items-start gap-4 max-w-[85%] ${
                    isAssistant ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-[#121212] font-mono text-xs font-bold ${
                      isAssistant ? "bg-[#E0E0DB] text-[#121212]" : "bg-[#121212] text-white"
                    }`}
                  >
                    {isAssistant ? "AI" : "US"}
                  </div>
                  <div>
                    <div
                      className={`rounded-none p-4 text-xs leading-relaxed ${
                        isAssistant
                          ? "bg-[#E0E0DB]/40 text-[#121212] border border-[#121212]/10 whitespace-pre-wrap"
                          : "bg-[#121212] text-white"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[9px] font-mono text-[#121212]/40 mt-1.5 block uppercase tracking-wider">
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start gap-4 max-w-[80%] mr-auto">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-[#121212] bg-[#E0E0DB] text-[#121212] font-mono text-xs font-bold">
                  AI
                </div>
                <div className="rounded-none p-4 text-xs bg-[#E0E0DB]/20 text-[#121212]/60 border border-[#121212]/10 flex items-center gap-2.5">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-[#121212]/40 animate-bounce" />
                  <span className="flex h-1.5 w-1.5 rounded-full bg-[#121212]/40 animate-bounce [animation-delay:0.2s]" />
                  <span className="flex h-1.5 w-1.5 rounded-full bg-[#121212]/40 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#121212]/60">Compiling Blueprint Solution...</span>
                </div>
              </div>
            )}

            {errorContext && (
              <div className="rounded-none bg-red-50 border border-red-300 p-4 flex items-start gap-3 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span className="font-mono">{errorContext}</span>
              </div>
            )}
          </div>

          {/* Quick Suggestions & Prompt form */}
          <div className="p-6 bg-white">
            {/* Suggestion tags */}
            <div className="flex flex-wrap gap-2.5 mb-5">
              {[
                "Which stack do you recommend for SaaS platforms?",
                "Do you sign client NDA contract forms up-front?",
                "Explain the system security audit procedures.",
                "Describe pricing scopes for custom automation tools."
              ].map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggest(sug)}
                  disabled={isLoading}
                  className="rounded-none border border-[#121212]/15 bg-[#F4F4F1]/60 hover:bg-[#121212] hover:text-white hover:border-[#121212] px-3.5 py-1.5 text-xs text-[#121212]/80 tracking-tight transition-all font-mono text-left disabled:opacity-40"
                >
                  {sug}
                </button>
              ))}
            </div>

            {/* Ingestion box */}
            <form onSubmit={handleSubmit} className="flex gap-3">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                disabled={isLoading}
                placeholder="PROMPT AI STRATOS SYSTEM VISITOR..."
                className="flex-1 rounded-none border border-[#121212] bg-[#F4F4F1]/30 hover:bg-[#F4F4F1]/10 px-4.5 py-3.5 text-xs font-mono placeholder-[#121212]/40 text-[#121212] focus:outline-none focus:bg-white disabled:bg-slate-100 uppercase"
              />
              <button
                type="submit"
                disabled={isLoading || !inputVal.trim()}
                className="rounded-none border border-[#121212] bg-[#121212] text-white px-6 py-3.5 flex items-center justify-center transition-colors font-mono uppercase text-xs font-bold tracking-widest hover:bg-transparent hover:text-[#121212] disabled:opacity-30 disabled:hover:bg-[#121212] disabled:hover:text-white"
              >
                Send
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
