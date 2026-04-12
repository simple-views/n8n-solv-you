import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const solutions = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="sol1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="url(#sol1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Multi-Channel AI Orchestration",
    description:
      "Stop chasing messages across different apps. Our AI handles queries from WhatsApp, Website, and Email in one smart workflow—classifying intent and responding instantly so your business is always active.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="sol2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="url(#sol2)" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="url(#sol2)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Unified Customer Experience",
    description:
      "Route every query from WhatsApp and Web to a single source of truth. Ensure 100% lead capture with zero manual entry.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="sol3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="url(#sol3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="url(#sol3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Subscription-Free Automation",
    description:
      "Own your infrastructure. I build custom n8n workflows that replace multiple expensive monthly SaaS tools, saving you lakhs every year.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="sol4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path d="M16 18l2-2-2-2" stroke="url(#sol4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 6L6 8l2 2" stroke="url(#sol4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.5 4l-5 16" stroke="url(#sol4)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Custom-Coded Business Logic",
    description:
      "No generic templates. Every workflow is built specifically around your brand voice, documents, and unique business rules.",
  },
];

const SolutionSection = () => {
  return (
    <section
      className="relative py-24 px-6 md:px-12 lg:px-20 xl:px-32 overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Central cyan/blue glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-[0.05]"
          style={{
            background: "radial-gradient(circle, #0ea5e9 0%, transparent 70%)",
            top: "20%",
            right: "-5%",
          }}
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-[0.04]"
          style={{
            background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
            bottom: "10%",
            left: "-5%",
          }}
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold uppercase tracking-wider mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              The Solution
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Smart Systems Built for Speed & Scale
            </h2>
            <p className="mt-5 text-base md:text-lg text-gray-400 max-w-3xl mx-auto font-medium leading-relaxed">
              I don't just build bots; I architect custom AI workflows that handle the heavy lifting, so you can focus on the big-picture growth.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <ScrollReveal key={solution.title} delay={index * 0.12}>
              <motion.div
                className="group relative p-8 rounded-2xl cursor-pointer transition-all duration-300 h-full"
                style={{
                  background: "rgba(15, 23, 42, 0.6)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid rgba(14,165,233,0.2)",
                }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(14,165,233,0.12), rgba(16,185,129,0.12))",
                    boxShadow: "0 0 24px rgba(14,165,233,0.15), inset 0 0 0 1px rgba(14,165,233,0.4)",
                  }}
                />

                <div className="relative z-10 flex gap-5">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, rgba(14,165,233,0.15), rgba(6,182,212,0.1))",
                      boxShadow: "0 0 20px rgba(14,165,233,0.1)",
                    }}
                  >
                    {solution.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{solution.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{solution.description}</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
