import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const problems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="glow1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <path d="M12 6v6l4 2" stroke="url(#glow1)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" stroke="url(#glow1)" strokeWidth="2" />
      </svg>
    ),
    title: "Wasted Hours on Routine Tasks",
    description:
      "Your team spends half their day answering the same 5–10 questions. This is valuable time that should be spent on sales and growth, not repetitive typing.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="glow2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="url(#glow2)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="9" cy="7" r="4" stroke="url(#glow2)" strokeWidth="2" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="url(#glow2)" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="url(#glow2)" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 11l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" stroke="url(#glow2)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Lost Leads & Missed Sales",
    description:
      "In today's market, a slow reply is a lost sale. When important messages slip through the cracks, your customers simply walk away to competitors.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="glow3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="url(#glow3)" strokeWidth="2" />
        <line x1="1" y1="1" x2="23" y2="23" stroke="url(#glow3)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Lack of Business Visibility",
    description:
      "Without a system, you have no idea why customers are complaining. You lose control over service quality because everything is buried in a messy inbox.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <defs>
          <linearGradient id="glow4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" stroke="url(#glow4)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="4" stroke="url(#glow4)" strokeWidth="2" />
        <path d="M7 17l-4 4" stroke="url(#glow4)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    title: "The Scaling Bottleneck",
    description:
      "You cannot grow if your workload doubles with every new customer. You need a system that works while you sleep so you can scale without limits.",
  },
];

const ProblemsSection = () => {
  return (
    <section
      className="relative py-24 px-6 md:px-12 lg:px-20 xl:px-32 overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Slow-moving mesh gradient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, #1e3a5f 0%, transparent 70%)",
            top: "-10%",
            left: "-10%",
          }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{
            background: "radial-gradient(circle, #2d3748 0%, transparent 70%)",
            bottom: "-15%",
            right: "-5%",
          }}
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-[0.05]"
          style={{
            background: "radial-gradient(circle, #1e293b 0%, transparent 70%)",
            top: "40%",
            left: "50%",
          }}
          animate={{ x: [0, 40, -20, 0], y: [0, -40, 20, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold uppercase tracking-wider mb-4 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              The Problem
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Is Your Business Stuck in Manual Mode?
            </h2>
            <p className="mt-5 text-base md:text-lg text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
              These are the silent growth-killers I help fix. If this feels familiar, you are losing more than just time.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <ScrollReveal key={problem.title} delay={index * 0.12}>
              <motion.div
                className="group relative p-8 rounded-2xl cursor-pointer transition-all duration-300"
                style={{
                  background: "rgba(15, 23, 42, 0.6)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid #1e293b",
                }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {/* Hover glow border overlay */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(99,102,241,0.15))",
                    border: "1px solid transparent",
                    backgroundClip: "padding-box",
                    boxShadow: "0 0 24px rgba(99,102,241,0.12), inset 0 0 0 1px rgba(99,102,241,0.3)",
                  }}
                />

                <div className="relative z-10 flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(239,68,68,0.1))",
                      boxShadow: "0 0 20px rgba(249,115,22,0.1)",
                    }}
                  >
                    {problem.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{problem.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{problem.description}</p>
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

export default ProblemsSection;
