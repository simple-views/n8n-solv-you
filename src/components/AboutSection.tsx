import { motion } from "framer-motion";
import { useState } from "react";
import { Webhook, Search, Lightbulb, Wrench, CheckCircle2, Cpu, Zap } from "lucide-react";
import ganeshPhoto from "@/assets/ganesh-photo.jpeg";

const nodes = [
  {
    id: "trigger",
    type: "TRIGGER",
    icon: Webhook,
    title: "Introduction",
    accent: "from-emerald-400 to-cyan-400",
    dot: "#10b981",
    text: "Hi, I'm an independent automation consultant specializing in building smart, reliable workflows for businesses that want to stop wasting time on manual tasks.",
    chips: ["Webhook", "Manual Trigger"],
  },
  {
    id: "process",
    type: "PROCESS",
    icon: Cpu,
    title: "Philosophy",
    accent: "from-cyan-400 to-blue-500",
    dot: "#06b6d4",
    text: "My focus is simple: understand your business process, identify what can be automated, and build custom solutions using n8n that actually work — day after day, without breaking.",
    chips: [
      { label: "Understand", icon: Search },
      { label: "Identify", icon: Lightbulb },
      { label: "Build", icon: Wrench },
    ],
  },
  {
    id: "output",
    type: "OUTPUT",
    icon: CheckCircle2,
    title: "Drive",
    accent: "from-blue-500 to-indigo-500",
    dot: "#3b82f6",
    text: "I believe in practical automation that delivers real value. No over-engineering, no unnecessary complexity. Just clean, efficient workflows tailored to what you need.",
    chips: ["Production Ready", "Tailored"],
  },
];

const AboutSection = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <section className="relative section-padding overflow-hidden" style={{ backgroundColor: "#020617", fontFamily: "'Inter', sans-serif" }}>
      {/* n8n logic map background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.18]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="n8nGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#3b82f6" />
            </pattern>
            <linearGradient id="dataLine" x1="0" x2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#n8nGrid)" />
          {/* Background mock nodes & connection lines */}
          {[
            { x: "8%", y: "20%" }, { x: "30%", y: "12%" }, { x: "55%", y: "28%" },
            { x: "78%", y: "15%" }, { x: "90%", y: "55%" }, { x: "70%", y: "75%" },
            { x: "40%", y: "85%" }, { x: "12%", y: "65%" },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x} y={n.y} width="48" height="32" rx="6" fill="none" stroke="#3b82f6" strokeOpacity="0.4" strokeWidth="1" />
              <motion.circle cx={n.x} cy={n.y} r="3" fill="#06b6d4"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }} />
            </g>
          ))}
          <motion.path d="M 100 180 Q 300 100 480 240 T 800 180" fill="none" stroke="url(#dataLine)" strokeWidth="1.5"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
          <motion.path d="M 200 600 Q 500 500 750 650" fill="none" stroke="url(#dataLine)" strokeWidth="1.5"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} />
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
              workflow.about.execute()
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
            className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-blue-500/15 bg-[#0A0A0B] min-h-[520px] group"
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
                online · workflow active
              </span>
            </div>

            {/* Floating glassmorphism identity card */}
            <div className="absolute bottom-5 left-5 right-5 p-5 rounded-xl border border-cyan-400/25 bg-white/[0.04] backdrop-blur-xl shadow-[0_0_40px_rgba(6,182,212,0.15)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-300/80 mb-1.5" style={{ fontFamily: "'Manrope', sans-serif" }}>
                    identity.node
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold text-white leading-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
                    Ganesh Patil
                  </h3>
                  <p className="text-cyan-300/90 text-sm mt-0.5">// AI Automation Builder</p>
                </div>
                <div className="w-10 h-10 rounded-lg border border-cyan-400/40 bg-cyan-500/10 flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-cyan-300" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-3 text-[11px] text-white/60">
                <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-cyan-400" /> 50+ workflows</span>
                <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-emerald-400" /> production-grade</span>
              </div>
            </div>
          </motion.div>

          {/* COLUMN 2 — The Logic Nodes */}
          <div className="lg:col-span-7 relative">
            {/* Connection rail (decorative, runs through nodes) */}
            <svg className="absolute left-6 top-0 bottom-0 w-1 hidden lg:block" preserveAspectRatio="none" viewBox="0 0 4 600">
              <motion.line
                x1="2" y1="0" x2="2" y2="600"
                stroke="url(#dataLine)" strokeWidth="2" strokeDasharray="4 4"
                animate={{ strokeDashoffset: [0, -16] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            <div className="space-y-5">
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
                    className="relative rounded-xl border bg-[#0A0A0B] transition-all duration-300 overflow-hidden"
                    style={{
                      borderColor: isActive ? `${node.dot}80` : "rgba(59,130,246,0.15)",
                      boxShadow: isActive ? `0 0 30px ${node.dot}30, inset 0 0 20px ${node.dot}10` : "none",
                    }}
                  >
                    {/* Node header bar */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-md flex items-center justify-center bg-gradient-to-br shadow-lg"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${node.dot}, ${node.dot}aa)`,
                            boxShadow: `0 0 12px ${node.dot}80`,
                          }}>
                          <Icon className="w-3.5 h-3.5 text-white" />
                        </div>
                        <div>
                          <p className="text-[9px] uppercase tracking-[0.2em] text-white/40" style={{ fontFamily: "'Manrope', sans-serif" }}>
                            {node.type} · node_{idx + 1}
                          </p>
                          <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>
                            {node.title}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <motion.span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: node.dot }}
                          animate={{ opacity: isActive ? [1, 0.3, 1] : 0.5, scale: isActive ? [1, 1.5, 1] : 1 }}
                          transition={{ duration: 0.8, repeat: isActive ? Infinity : 0 }}
                        />
                        <span className="text-[10px] text-white/40 font-mono">
                          {isActive ? "executing..." : "idle"}
                        </span>
                      </div>
                    </div>

                    {/* Node body */}
                    <div className="p-5">
                      <p className="text-white/75 text-[15px] leading-relaxed">
                        {node.text}
                      </p>

                      {/* Chips / sub-nodes */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {node.chips.map((chip, i) => {
                          if (typeof chip === "string") {
                            return (
                              <span key={i} className="px-2.5 py-1 text-[11px] rounded-md border border-white/10 bg-white/[0.03] text-white/60 font-mono">
                                {chip}
                              </span>
                            );
                          }
                          const ChipIcon = chip.icon;
                          return (
                            <span key={i} className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] rounded-md border bg-black/30"
                              style={{ borderColor: `${node.dot}40`, color: node.dot }}>
                              <ChipIcon className="w-3 h-3" />
                              {chip.label}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Output port */}
                    {idx < nodes.length - 1 && (
                      <div className="absolute -bottom-2.5 left-10 w-2 h-2 rounded-full border-2 z-10"
                        style={{ borderColor: node.dot, backgroundColor: "#0A0A0B" }} />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer signature line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-white/50 text-sm mt-12"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          <span className="text-cyan-400">▸</span> Every project I take on is an opportunity to make someone's work life easier. <span className="text-cyan-400">That's what drives me.</span>
        </motion.p>
      </div>
    </section>
  );
};

export default AboutSection;
