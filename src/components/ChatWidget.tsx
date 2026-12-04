import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  ArrowUp,
  Loader2,
  ArrowRight,
} from "lucide-react";
import brandLogo from "@/assets/src/assets/GPFlow_icon.png"; // <-- Update this filename to match your actual logo in src/assets/

// Paste your n8n Chat / Webhook Production URL here when ready
// Expected request: POST { chatInput: string, sessionId: string }
// Expected response: { output: string } or { reply: string }
const N8N_CHAT_WEBHOOK_URL = "";

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "How does WhatsApp automation work?",
  "What is a RAG-powered system?",
  "Can I start with a pilot?",
];

const getFallbackReply = (input: string): string => {
  const q = input.toLowerCase();
  if (q.includes("whatsapp") || q.includes("web")) {
    return "I build 24/7 AI support systems on WhatsApp, your website, or both—answering customer questions in multiple languages using your approved business details, logging leads to Google Sheets, and escalating urgent requests to your team.";
  }
  if (q.includes("rag") || q.includes("document")) {
    return "RAG (Retrieval-Augmented Generation) locks the AI strictly to your own business documents, pricing, and FAQs. Instead of guessing like generic chatbots, it only answers using your approved information.";
  }
  if (q.includes("pilot") || q.includes("price") || q.includes("cost")) {
    return "Every workflow is tailored to your business requirements. Share what you want to automate in the contact form below, and Ganesh will get back to you within 24 hours with a clear plan.";
  }
  return "Thanks for reaching out! My live AI agent is being connected shortly. Drop your details in the contact form below and Ganesh will reply personally within 24 hours.";
};

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => `web_${Math.random().toString(36).slice(2, 11)}`);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm the GPFlowAI Assistant. Ask me anything about WhatsApp, Email, or Website automation.",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      let replyText = "";

      if (N8N_CHAT_WEBHOOK_URL) {
        const res = await fetch(N8N_CHAT_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chatInput: trimmed,
            sessionId,
          }),
        });

        if (!res.ok) throw new Error("Webhook request failed");
        const data = await res.json();
        replyText =
          data.output ||
          data.reply ||
          data.text ||
          "Thanks for your message! Ganesh will get back to you shortly.";
      } else {
        await new Promise((r) => setTimeout(r, 500));
        replyText = getFallbackReply(trimmed);
      }

      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}_bot`, role: "assistant", text: replyText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}_err`,
          role: "assistant",
          text: "I'm having trouble connecting right now. Please use the contact form below and Ganesh will reply within 24 hours.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const scrollToContact = () => {
    setOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[380px] rounded-3xl overflow-hidden flex flex-col border border-white/[0.1]"
            style={{
              background: "linear-gradient(180deg, #0b1120 0%, #060a14 100%)",
              boxShadow:
                "0 24px 70px -12px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(56, 189, 248, 0.1)",
              maxHeight: "min(560px, calc(100vh - 6.5rem))",
            }}
          >
            {/* Header with Actual Brand Logo */}
            <div className="px-5 py-4 flex items-center justify-between bg-white/[0.02] border-b border-white/[0.07]">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-[#020617] border border-cyan-400/35 p-1.5 flex items-center justify-center overflow-hidden shadow-[0_0_16px_rgba(14,165,233,0.2)]">
                    <img
                      src={brandLogo}
                      alt="GPFlowAI"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b1120]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-tight">
                    GPFlowAI
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    AI Automation Assistant
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 min-h-[280px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2.5 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full bg-[#020617] border border-cyan-400/30 p-1 flex items-center justify-center shrink-0 mb-0.5 overflow-hidden">
                      <img
                        src={brandLogo}
                        alt="GPFlowAI"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-2xl rounded-br-md text-white"
                        : "rounded-2xl rounded-bl-md bg-white/[0.05] text-slate-200"
                    }`}
                    style={
                      msg.role === "user"
                        ? {
                            background:
                              "linear-gradient(135deg, #0ea5e9 0%, #4f46e5 100%)",
                          }
                        : undefined
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick-Prompt Rows */}
              {messages.length === 1 && (
                <div className="pt-1 pl-8 space-y-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="w-full group flex items-center justify-between gap-2 text-left text-xs px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-cyan-500/[0.1] border border-white/[0.08] hover:border-cyan-400/35 text-slate-200 hover:text-white transition-all duration-200 cursor-pointer"
                    >
                      <span>{prompt}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex items-end gap-2.5 justify-start">
                  <div className="w-6 h-6 rounded-full bg-[#020617] border border-cyan-400/30 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={brandLogo}
                      alt="GPFlowAI"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-white/[0.05] text-slate-300 text-xs flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    Typing...
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Unified Capsule Input + Clear High-Contrast Footer Link */}
            <div className="px-4 pb-4 pt-2">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-2xl bg-white/[0.06] border border-white/[0.1] focus-within:border-cyan-400/50 focus-within:bg-white/[0.08] pl-4 pr-1.5 py-1.5 transition-all"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  maxLength={500}
                  className="flex-1 bg-transparent text-[13.5px] text-white placeholder:text-slate-400 focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white disabled:opacity-35 transition-all cursor-pointer shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
                  }}
                >
                  <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </form>

              <div className="mt-3 flex items-center justify-center">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Need a custom workflow?{" "}
                  <span className="text-cyan-400 font-medium underline underline-offset-4 hover:text-cyan-300">
                    Send an inquiry →
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close chat" : "Open chat"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
          boxShadow: "0 8px 30px rgba(14, 165, 233, 0.38)",
        }}
      >
        {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
