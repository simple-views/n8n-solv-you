import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const solutions = [
  {
    number: "01",
    title: "Specialized Automation Systems",
    description:
      "Dedicated workflows for Email, WhatsApp, or Web, custom-built to handle auto-replies and instant notifications on autopilot.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="3" stroke="url(#sol1)" strokeWidth="2" />
        <path d="M12 1v6m0 6v6" stroke="url(#sol1)" strokeWidth="2" strokeLinecap="round" />
        <path d="M21 12h-6m-6 0H3" stroke="url(#sol1)" strokeWidth="2" strokeLinecap="round" />
        <path d="M18.36 5.64l-4.24 4.24m-4.24 4.24l-4.24 4.24" stroke="url(#sol1)" strokeWidth="2" strokeLinecap="round" />
        <path d="M18.36 18.36l-4.24-4.24m-4.24-4.24L5.64 5.64" stroke="url(#sol1)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Centralized Query Tracking",
    description:
      "A unified system where every message from all channels is instantly logged into a single Google Sheet. Track and route your leads from one familiar place—ensuring no query is ever lost.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path d="M3 6h18M3 10h18M3 14h12M3 18h8" stroke="url(#sol2)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Cost-Effective Automation",
    description:
      "Custom-built workflows that replace expensive SaaS subscriptions. By using owned automation logic, you eliminate high monthly software bills and reduce overhead.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path d="M12 2v20" stroke="url(#sol3)" strokeWidth="2" strokeLinecap="round" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="url(#sol3)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Tailored to Your Business",
    description:
      "No generic, one-size-fits-all templates. Every system is engineered from the ground up to fit your specific business logic and operational needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="url(#sol4)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5" stroke="url(#sol4)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M2 12l10 5 10-5" stroke="url(#sol4)" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const SolutionSection = () => {
  return (
    <section
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-32 overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hue-shift">
        {/* Central Pulsing Glow */}
        <motion.div
          className="absolute w-[900px] h-[900px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.12) 0%, rgba(6,182,212,0.08) 40%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Floating Orbs */}
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)",
            top: "10%",
            right: "5%",
            filter: "blur(40px)",
          }}
          animate={{
            x: [0, -60, 0],
            y: [0, 40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.div
          className="absolute w-[250px] h-[250px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)",
            bottom: "15%",
            left: "10%",
            filter: "blur(35px)",
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14,165,233,0.5) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <motion.span 
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                The Solution
              </span>
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              Smart Systems Built for{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Speed & Scale
              </span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-gray-300 max-w-3xl mx-auto font-medium leading-relaxed">
              I don't just build bots; I architect custom AI workflows that handle the heavy lifting, so you can focus on the big-picture growth.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <ScrollReveal key={solution.title} delay={index * 0.15}>
              <motion.div
                className="group relative h-full"
                whileHover="hover"
                initial="rest"
                animate="rest"
                variants={{
                  rest: { y: 0 },
                  hover: { y: -12 },
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Card Background with Glassmorphism */}
                <div
                  className="relative p-8 md:p-10 rounded-2xl h-full overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.5))",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(14,165,233,0.15)",
                  }}
                >
                  {/* Animated Border Gradient */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: "linear-gradient(135deg, rgba(14,165,233,0.3) 0%, rgba(16,185,129,0.3) 50%, rgba(14,165,233,0.3) 100%)",
                      padding: "1px",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "xor",
                      WebkitMaskComposite: "xor",
                    }}
                    variants={{
                      rest: { opacity: 0 },
                      hover: { opacity: 1 },
                    }}
                  />

                  {/* Inner Glow Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: "radial-gradient(ellipse at top left, rgba(14,165,233,0.15) 0%, transparent 50%)",
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Header with Number and Icon */}
                    <div className="flex items-start justify-between mb-6">
                      <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500/30 to-emerald-500/30">
                        {solution.number}
                      </span>
                      <motion.div
                        className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                        style={{
                          background: "linear-gradient(135deg, rgba(14,165,233,0.15), rgba(16,185,129,0.1))",
                          boxShadow: "0 0 30px rgba(14,165,233,0.15)",
                        }}
                        whileHover={{ 
                          scale: 1.1,
                          rotate: 5,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {solution.icon}
                      </motion.div>
                    </div>

                    {/* Title with Gradient Reveal on Hover */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-emerald-300 transition-all duration-300">
                      {solution.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300/85 leading-relaxed text-sm md:text-base group-hover:text-gray-200 transition-colors duration-300">
                      {solution.description}
                    </p>

                    {/* Bottom Accent Line */}
                    <motion.div
                      className="mt-6 h-[2px] bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full"
                      initial={{ width: "0%", opacity: 0 }}
                      variants={{
                        rest: { width: "0%", opacity: 0 },
                        hover: { width: "30%", opacity: 1 },
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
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
