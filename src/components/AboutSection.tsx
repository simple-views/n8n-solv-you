import { motion } from "framer-motion";
import { useState } from "react";
import { Webhook, Cpu, CheckCircle2, Zap, Sparkles } from "lucide-react";
import ganeshPhoto from "@/assets/ganesh-photo.jpeg";

const H = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <span
    className="font-semibold px-1 rounded"
    style={{
      color,
      backgroundColor: `${color}14`,
      textShadow: `0 0 12px ${color}55`,
    }}
  >
    {children}
  </span>
);

const nodes = [
  {
    id: "trigger",
    icon: Webhook,
    title: "Introduction",
    dot: "#10b981",
    content: (
      <>
        Hi, I'm <H color="#10b981">Ganesh Patil</H>, an{" "}
        <H color="#10b981">AI Automation Builder</H>. I specialize in building reliable,{" "}
        <H color="#34d399">24/7 AI-powered customer support systems</H> for{" "}
        <H color="#34d399">WhatsApp and websites</H> using <H color="#10b981">n8n</H>. I design the back-end workflows that help businesses answer customer conversations automatically, safely, and smoothly.
      </>
    ),
  },
  {
    id: "process",
    icon: Cpu,
    title: "Philosophy",
    dot: "#06b6d4",
    content: (
      <>
        I don't build <H color="#f87171">old-school chatbots</H> that force your customers to click buttons or type exact keywords — when a customer types a real question,{" "}
        <H color="#f87171">button bots break</H>. Instead, I build smart workflows using{" "}
        <H color="#06b6d4">RAG</H> to link the AI strictly to{" "}
        <H color="#06b6d4">your business documents</H>, so it answers in{" "}
        <H color="#22d3ee">natural language</H> without guessing. And because real-world systems can face{" "}
        <H color="#fbbf24">unexpected lags or API drops</H>, I build a{" "}
        <H color="#06b6d4">live log</H> into every pipeline to monitor performance, catch issues, and keep things running reliably.
      </>
    ),
  },
  {
    id: "output",
    icon: CheckCircle2,
    title: "Drive",
    dot: "#3b82f6",
    content: (
      <>
        I believe in <H color="#60a5fa">practical automation</H> that delivers{" "}
        <H color="#60a5fa">real value</H>. No over-engineering, no unnecessary complexity — just{" "}
        <H color="#3b82f6">clean, efficient workflows</H> tailored to what you need.
      </>
    ),
  },
];

const AboutSection = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <section className="relative section-padding overflow-hidden" style={{ backgroundColor: "#020617", fontFamily: "'Inter', sans-serif" }}>
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.15]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="n8nGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#3b82f6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#n8nGrid)" />
        </svg>
      </div>

      {/* Center cyan glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-md mb-5">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs uppercase tracking-[0.2em] text-cyan-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              About Me
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            About <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">The Builder</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* COLUMN 1 — The Human */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-blue-500/15 bg-[#0A0A0B] min-h-[560px] group"
          >
            <img
              src={ganeshPhoto}
              alt="Ganesh Patil — AI Automation Builder"
              className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/60 via-transparent to-transparent" />

            {/* Top status pill */}
            <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-md border border-emerald-500/30 bg-black/40 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-emerald-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
                Available for Projects
              </span>
            </div>

            {/* Floating glassmorphism identity card */}
            <div className="absolute bottom-5 left-5 right-5 p-6 rounded-xl border border-cyan-400/25 bg-white/[0.04] backdrop-blur-xl shadow-[0_0_40px_rgba(6,182,212,0.15)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
                    Ganesh Patil
                  </h3>
                  <p className="text-cyan-300/90 text-sm mt-1.5 font-medium">AI Automation Builder</p>
                </div>
                <div className="w-11 h-11 rounded-lg border border-cyan-400/40 bg-cyan-500/10 flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-cyan-300" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-4 text-[11px] text-white/60">
                <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-cyan-400" /> 50+ Workflows Built</span>
                <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-emerald-400" /> Production Ready</span>
              </div>
            </div>
          </motion.div>

          {/* COLUMN 2 — The Logic Nodes */}
          <div className="lg:col-span-7 relative">
            <div className="space-y-12 relative">
              {nodes.map((node, idx) => {
                const Icon = node.icon;
                const isActive = activeNode === node.id;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    onMouseEnter={() => setActiveNode(node.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    className="relative rounded-xl border bg-[#0A0A0B] transition-all duration-300"
                    style={{
                      borderColor: isActive ? `${node.dot}80` : "rgba(59,130,246,0.15)",
                      boxShadow: isActive ? `0 0 30px ${node.dot}30, inset 0 0 20px ${node.dot}10` : "none",
                    }}
                  >
                    <div className="flex items-start gap-4 p-5">
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${node.dot}, ${node.dot}aa)`,
                          boxShadow: `0 0 16px ${node.dot}70`,
                        }}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-white mb-1.5" style={{ fontFamily: "'Manrope', sans-serif" }}>
                          {node.title}
                        </h4>
                        <p className="text-white/75 text-[15px] leading-relaxed">
                          {node.content}
                        </p>
                      </div>
                    </div>

                    {/* Glowing connection line to next node */}
                    {idx < nodes.length && (
                      <div className="absolute left-[38px] -bottom-12 h-12 w-[3px] -translate-x-[1px] pointer-events-none">
                        {/* Outer halo glow */}
                        <div
                          className="absolute inset-y-0 -left-2 -right-2 blur-md opacity-70"
                          style={{
                            background: `linear-gradient(to bottom, ${node.dot}80, ${nodes[idx + 1]?.dot || "#22c55e"}80)`,
                          }}
                        />
                        {/* Core line */}
                        <div
                          className="absolute inset-0 rounded-full"
                          style={{
                            background: `linear-gradient(to bottom, ${node.dot}, ${nodes[idx + 1]?.dot || "#22c55e"})`,
                            boxShadow: `0 0 10px ${node.dot}, 0 0 20px ${node.dot}aa`,
                          }}
                        />
                        {/* Traveling pulse */}
                        <motion.div
                          className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: "#ffffff",
                            boxShadow: `0 0 12px ${node.dot}, 0 0 24px ${node.dot}, 0 0 40px ${node.dot}cc`,
                          }}
                          animate={{ top: ["-8%", "108%"], opacity: [0, 1, 1, 0] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: idx * 0.4, times: [0, 0.15, 0.85, 1] }}
                        />
                        {/* Secondary slower pulse */}
                        <motion.div
                          className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: node.dot,
                            boxShadow: `0 0 10px ${node.dot}`,
                          }}
                          animate={{ top: ["-8%", "108%"] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: idx * 0.4 + 0.9 }}
                        />
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* SUCCESS Node — final */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="relative rounded-xl border bg-gradient-to-br from-emerald-500/[0.08] to-emerald-500/[0.02] overflow-hidden"
                style={{
                  borderColor: "rgba(34,197,94,0.35)",
                  boxShadow: "0 0 30px rgba(34,197,94,0.15), inset 0 0 30px rgba(34,197,94,0.05)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
                <div className="flex items-start gap-4 p-5">
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 relative"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #22c55e, #10b981)",
                      boxShadow: "0 0 20px rgba(34,197,94,0.7)",
                    }}>
                    <Sparkles className="w-5 h-5 text-white" />
                    <motion.span
                      className="absolute inset-0 rounded-lg border-2 border-emerald-400"
                      animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h4 className="text-lg font-bold text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>
                        Success
                      </h4>
                      <span className="text-[10px] uppercase tracking-widest text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-400/30 bg-emerald-500/10">
                        Output
                      </span>
                    </div>
                    <p className="text-white/85 text-[15px] leading-relaxed italic">
                      Every project I take on is an opportunity to make someone's work life easier.
                      <span className="text-emerald-300 not-italic font-medium"> That's what drives me.</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
