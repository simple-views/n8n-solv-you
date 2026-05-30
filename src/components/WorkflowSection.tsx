import { motion } from "framer-motion";
import { Webhook, Workflow, Send, BadgeCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    icon: Webhook,
    label: "Trigger",
    desc: "Email received, form submitted, or scheduled event",
    color: "#f97316", // orange — ignition
    bg: "rgba(249,115,22,0.12)",
    ring: "rgba(249,115,22,0.35)",
    shape: "hex", // hexagon for trigger
    tag: "WEBHOOK",
  },
  {
    icon: Workflow,
    label: "Logic",
    desc: "Route, filter, and process data intelligently",
    color: "#a855f7", // purple — thinking
    bg: "rgba(168,85,247,0.12)",
    ring: "rgba(168,85,247,0.35)",
    shape: "diamond",
    tag: "IF / SWITCH",
  },
  {
    icon: Send,
    label: "Action",
    desc: "Send replies, create tickets, update records",
    color: "#0ea5e9", // blue — execution
    bg: "rgba(14,165,233,0.12)",
    ring: "rgba(14,165,233,0.35)",
    shape: "circle",
    tag: "EXECUTE",
  },
  {
    icon: BadgeCheck,
    label: "Result",
    desc: "Task completed, customer notified, data logged",
    color: "#22c55e", // green — success
    bg: "rgba(34,197,94,0.12)",
    ring: "rgba(34,197,94,0.35)",
    shape: "square",
    tag: "SUCCESS",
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
  const base =
    "w-24 h-24 flex items-center justify-center relative backdrop-blur-md";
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
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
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
              From Trigger to{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400">
                Result
              </span>
            </h2>
            <p className="section-subheading mt-4 mx-auto text-slate-400">
              Every automation I build follows a clear, reliable flow — designed for your specific business needs.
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
                      style={{ background: `radial-gradient(circle, ${step.color}55, transparent 70%)`, filter: "blur(14px)" }}
                      animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.4, ease: "easeInOut" }}
                    />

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
                        <step.icon className="h-9 w-9" style={{ color: step.color }} strokeWidth={1.8} />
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
                      <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${step.color}, ${steps[index + 1].color})`, opacity: 0.4 }} />
                      <motion.div
                        className="absolute left-0 right-0 h-6"
                        style={{ background: `linear-gradient(to bottom, transparent, ${step.color}, transparent)` }}
                        animate={{ y: ["-24px", "44px"] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                  )}

                  <span
                    className="text-[10px] font-mono font-semibold tracking-[0.18em] mb-2 px-2 py-0.5 rounded"
                    style={{ color: step.color, background: `${step.color}14`, border: `1px solid ${step.color}30` }}
                  >
                    {step.tag}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{step.label}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-[210px]">{step.desc}</p>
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
