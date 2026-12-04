import { motion } from "framer-motion";
import {
  Instagram,
  MessageSquare,
  Mail,
  BrainCircuit,
  FileSpreadsheet,
  Headset,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const WhatsAppGlyph = ({ className = "", color }: { className?: string; color: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.23 8.23 0 0 1 8.24 8.24c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.64 4.19 3.7.59.26 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
  </svg>
);

const steps = [
  {
    icon: MessageSquare,
    label: "Customer Reaches Out",
    desc: "A customer messages you on WhatsApp, Instagram, your website, or sends an email—in any language they're comfortable with.",
    color: "#f97316", // orange — ignition
    bg: "rgba(249,115,22,0.12)",
    ring: "rgba(249,115,22,0.35)",
    shape: "hex",
    tag: "INQUIRY",
  },
  {
    icon: BrainCircuit,
    label: "Instant, Accurate Reply",
    desc: "Your custom AI system pulls the exact answer from your approved business details and replies in seconds—24/7.",
    color: "#a855f7", // purple — thinking
    bg: "rgba(168,85,247,0.12)",
    ring: "rgba(168,85,247,0.35)",
    shape: "diamond",
    tag: "AI SUPPORT SYSTEM",
  },
  {
    icon: FileSpreadsheet,
    label: "Qualified & Logged",
    desc: "Every inquiry, contact detail, and buyer requirement is automatically sorted and saved into one clean Google Sheet.",
    color: "#0ea5e9", // blue — execution
    bg: "rgba(14,165,233,0.12)",
    ring: "rgba(14,165,233,0.35)",
    shape: "circle",
    tag: "AUTO-TRACKING",
  },
  {
    icon: Headset,
    label: "Smart Human Handoff",
    desc: "Need a custom quote or personal call? You or your team get an instant alert with the full conversation summary.",
    color: "#22c55e", // green — success
    bg: "rgba(34,197,94,0.12)",
    ring: "rgba(34,197,94,0.35)",
    shape: "square",
    tag: "TEAM ALERT",
  },
];

const ShapeWrapper = ({
  shape,
  color,
  bg,
  ring,
  children,
}: {
  shape: string;
  color: string;
  bg: string;
  ring: string;
  children: React.ReactNode;
}) => {
  const base = "w-24 h-24 flex items-center justify-center relative backdrop-blur-md";
  const style = {
    background: `linear-gradient(135deg, ${bg}, rgba(255,255,255,0.02))`,
    border: `1.5px solid ${ring}`,
    boxShadow: `0 0 30px ${color}33, inset 0 0 20px ${color}10`,
  } as React.CSSProperties;

  if (shape === "hex") {
    return (
      <div
        className={base}
        style={{
          ...style,
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
      >
        {children}
      </div>
    );
  }
  if (shape === "diamond") {
    return (
      <div className={base} style={{ ...style, transform: "rotate(45deg)", borderRadius: "12px" }}>
        <div style={{ transform: "rotate(-45deg)" }}>{children}</div>
      </div>
    );
  }
  if (shape === "circle") {
    return (
      <div className={base} style={{ ...style, borderRadius: "9999px" }}>
        {children}
      </div>
    );
  }
  return (
    <div className={base} style={{ ...style, borderRadius: "18px" }}>
      {children}
    </div>
  );
};

const WorkflowSection = () => {
  return (
    <section className="section-padding overflow-hidden relative" style={{ background: "#020617" }}>
      {/* Subtle grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="text-xs font-semibold text-sky-400 uppercase tracking-[0.25em]">
              · How It Works ·
            </span>
            <h2 className="section-heading mt-4 text-white">
              From First Message to{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400">
                Organized Lead
              </span>
            </h2>
            <p className="section-subheading mt-4 mx-auto text-slate-300 max-w-2xl">
              Here is exactly what happens in the background the moment a customer reaches out—whether it&apos;s 2 PM on a busy Tuesday or 11 PM on a Sunday.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Animated connection line - desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] z-0 overflow-hidden rounded-full">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #f97316 0%, #a855f7 33%, #0ea5e9 66%, #22c55e 100%)",
                opacity: 0.35,
              }}
            />
            {/* Traveling pulse */}
            <motion.div
              className="absolute top-0 h-full w-40"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)",
                filter: "blur(1px)",
              }}
              animate={{ x: ["-160px", "120%"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Secondary slower pulse */}
            <motion.div
              className="absolute top-0 h-full w-24"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(125,211,252,0.8), transparent)",
              }}
              animate={{ x: ["-100px", "120%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear", delay: 1 }}
            />
          </div>

          {/* Live data packet travelling along the line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] z-[5] pointer-events-none">
            <motion.div
              className="absolute -top-[3px] w-2 h-2 rounded-full"
              style={{ background: "#ffffff", boxShadow: "0 0 12px 4px rgba(125,211,252,0.9)" }}
              animate={{ x: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "linear", times: [0, 0.08, 0.92, 1] }}
            />
            <motion.div
              className="absolute -top-[2px] w-1.5 h-1.5 rounded-full"
              style={{ background: "#22c55e", boxShadow: "0 0 10px 3px rgba(34,197,94,0.8)" }}
              animate={{ x: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "linear", delay: 1.9, times: [0, 0.08, 0.92, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative z-10">
            {steps.map((step, index) => (
              <ScrollReveal key={step.label} delay={index * 0.12}>
                <div className="flex flex-col items-center text-center group">
                  <motion.div
                    className="relative mb-6"
                    whileHover={{ scale: 1.08, y: -4 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    {/* Outer pulsing halo */}
                    <motion.div
                      className="absolute inset-0 -m-3 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${step.color}55, transparent 70%)`,
                        filter: "blur(14px)",
                      }}
                      animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.4, ease: "easeInOut" }}
                    />

                    {/* Continuous breathing glow behind the final result */}
                    {index === steps.length - 1 && (
                      <>
                        <motion.div
                          className="absolute inset-0 -m-8 rounded-full pointer-events-none"
                          style={{
                            background: `radial-gradient(circle, ${step.color}66, transparent 70%)`,
                            filter: "blur(26px)",
                          }}
                          animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.85, 0.35] }}
                          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                          className="absolute inset-0 -m-2 rounded-[22px] pointer-events-none"
                          style={{ border: `1px solid ${step.color}55` }}
                          animate={{ scale: [1, 1.18, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{ duration: 3.4, repeat: Infinity, ease: "easeOut" }}
                        />
                      </>
                    )}

                    {/* Floating rotation for non-diamond shapes */}
                    <motion.div
                      animate={
                        step.shape === "diamond"
                          ? { y: [0, -6, 0] }
                          : { y: [0, -6, 0], rotate: [0, 2, -2, 0] }
                      }
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
                    >
                      <ShapeWrapper shape={step.shape} color={step.color} bg={step.bg} ring={step.ring}>
                        {index === 0 ? (
                          <div className="grid grid-cols-2 gap-2 place-items-center">
                            <WhatsAppGlyph className="h-4 w-4" color="#25D366" />
                            <Instagram className="h-4 w-4" style={{ color: "#E1306C" }} strokeWidth={2} />
                            <Mail className="h-4 w-4" style={{ color: "#38bdf8" }} strokeWidth={2} />
                            <MessageSquare className="h-4 w-4" style={{ color: step.color }} strokeWidth={2} />
                          </div>
                        ) : (
                          <step.icon className="h-9 w-9" style={{ color: step.color }} strokeWidth={1.8} />
                        )}
                      </ShapeWrapper>
                    </motion.div>

                    {/* Step number badge */}
                    <motion.span
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center z-20"
                      style={{
                        background: step.color,
                        color: "#020617",
                        boxShadow: `0 0 16px ${step.color}cc`,
                      }}
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.15, type: "spring", stiffness: 280 }}
                    >
                      {index + 1}
                    </motion.span>

                    {/* Connection dot on the line (desktop) */}
                    <div
                      className="hidden md:block absolute -bottom-[34px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full z-20"
                      style={{ background: step.color, boxShadow: `0 0 12px ${step.color}` }}
                    />
                  </motion.div>

                  {/* Mobile vertical connector */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden w-[2px] h-10 relative overflow-hidden mb-3 rounded-full">
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(to bottom, ${step.color}, ${steps[index + 1].color})`,
                          opacity: 0.4,
                        }}
                      />
                      <motion.div
                        className="absolute left-0 right-0 h-6"
                        style={{
                          background: `linear-gradient(to bottom, transparent, ${step.color}, transparent)`,
                        }}
                        animate={{ y: ["-24px", "44px"] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                  )}

                  <span
                    className="text-[10px] font-mono font-semibold tracking-[0.18em] mb-2 px-2.5 py-0.5 rounded inline-flex items-center gap-1.5"
                    style={{
                      color: step.color,
                      background: `${step.color}14`,
                      border: `1px solid ${step.color}30`,
                    }}
                  >
                    {index === steps.length - 1 && (
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "#22c55e", boxShadow: "0 0 8px #22c55e" }}
                        animate={{ opacity: [1, 0.15, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}
                    {step.tag}
                  </span>

                  <h3 className="text-xl font-bold text-white mb-2">{step.label}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-[240px]">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
