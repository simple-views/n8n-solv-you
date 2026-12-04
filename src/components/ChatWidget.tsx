import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Loader2, ArrowDownRight } from "lucide-react";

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
    return "Every workflow is tailored to your business requirements. You can share what you want to automate in the contact form below, and Ganesh will get back to you within 24 hours with a clear plan.";
  }
  return "Thanks for reaching out! My live AI agent is being connected shortly. In the meantime, drop your details in the contact form below and Ganesh will reply personally within 24 hours.";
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
        // Temporary smart response until n8n webhook is connected
        await new Promise((r) => setTimeout(r, 550));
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
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] rounded-2xl overflow-hidden border shadow-2xl flex flex-col"
            style={{
              background: "rgba(10, 15, 30, 0.96)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderColor: "rgba(14,165,233,0.28)",
              boxShadow: "0 20px 60px -15px rgba(2,6,23,0.9), 0 0 30px rgba(14,165,233,0.15)",
              maxHeight: "min(540px, calc(100vh - 7rem))",
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-3.5 flex items-center justify-between border-b"
              style={{
                background:
                  "linear-gradient(135deg, rgba(14,165,233,0.14), rgba(99,102,241,0.12))",
                borderColor: "rgba(14,165,233,0.18)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                    boxShadow: "0 0 16px rgba(14,165,233,0.35)",
                  }}
                >
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">
                    GPFlowAI Assistant
                  </h4>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online • Instant Replies
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[260px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "text-white rounded-br-sm"
                        : "text-slate-200 rounded-bl-sm border border-white/10 bg-white/[0.05]"
                    }`}
                    style={
                      msg.role === "user"
                        ? { background: "linear-gradient(135deg, #0ea5e9, #6366f1)" }
                        : undefined
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick starter chips (shown on initial state) */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-xs px-3 py-1.5 rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.05] text-slate-400 text-xs flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    Thinking...
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Jump to Contact strip */}
            <div className="px-4 py-2 border-t border-white/5 bg-white/[0.02] flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Have a custom requirement?</span>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                Send Inquiry <ArrowDownRight className="w-3 h-3" />
              </button>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/10 flex items-center gap-2 bg-[#020617]/60"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about automation..."
                maxLength={500}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white disabled:opacity-40 transition-opacity cursor-pointer shrink-0"
                style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)" }}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close chat" : "Open chat"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
          boxShadow: "0 0 28px rgba(14,165,233,0.4)",
        }}
      >
        {!open && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-cyan-400"
            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
        {open ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
