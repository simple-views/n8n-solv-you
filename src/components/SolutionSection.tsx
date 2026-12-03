import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const solutions = [
  {
    number: "01",
    badge: "24/7 • EN / HI / MR",
    title: "Instant 24/7 Replies on WhatsApp, Email & Web",
    description: (
      <>
        Your custom AI support system answers routine questions—pricing, product details, location, and FAQs—
        <span className="text-white font-medium">in seconds, day or night</span>. It replies naturally in English, Hindi, or Marathi using only your approved business information.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path
          d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"
          stroke="url(#sol1)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    badge: "Smart Human Handoff",
    title: "Automatic Lead Qualification & Human Handoff",
    description: (
      <>
        Never lose a serious buyer when you're busy, in a meeting, or offline. The system collects key customer details automatically and{" "}
        <span className="text-white font-medium">alerts you immediately</span> whenever a buyer needs a custom quote or a personal call.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path
          d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
          stroke="url(#sol2)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="8.5" cy="7" r="4" stroke="url(#sol2)" strokeWidth="2" />
        <path
          d="M17 11l2 2 4-4"
          stroke="url(#sol2)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "03",
    badge: "1 Clean Google Sheet",
    title: "Every Inquiry Organized in One Google Sheet",
    description: (
      <>
        Stop digging through messy WhatsApp chats and crowded inboxes. Every customer question and qualified lead is automatically sorted and logged into{" "}
        <span className="text-white font-medium">one clean Google Sheet</span> so your team can follow up without missing a beat.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="2"
          stroke="url(#sol3)"
          strokeWidth="2"
        />
        <path d="M3 9h18M9 21V9" stroke="url(#sol3)" strokeWidth="2" />
      </svg>
    ),
  },
  {
    number: "04",
    badge: "100% Done-For-You",
    title: "100% Done-For-You & Ready for Any Volume",
    description: (
      <>
        No complicated software to learn or set up yourself. I{" "}
        <span className="text-white font-medium">design, build, and maintain</span> the entire workflow around how your business operates—so whether you get 10 messages a day or 500, every customer gets a fast, accurate response.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="sol4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path
          d="M12 2L2 7l10 5 10-5-10-5z"
          stroke="url(#sol4)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M2 17l10 5 10-5"
          stroke="url(#sol4)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M2 12l10 5 10-5"
          stroke="url(#sol4)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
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
            background:
              "radial-gradient(circle, rgba(14,165,233,0.12) 0%, rgba(6,182,212,0.08) 40%, transparent 70%)",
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
            background:
              "radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)",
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
            background:
              "radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)",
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
            backgroundSize: "50px 50px",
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
              Custom AI Support Built for{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Speed & Clarity
              </span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              Done-for-you automation built around your actual workflow—so every inquiry gets answered fast and every serious lead reaches you cleanly.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <ScrollReveal key={solution.title} delay={index * 0.12}>
              <motion.div
                className="group relative h-full"
                whileHover="hover"
                initial="rest"
                animate="rest"
                variants={{
                  rest: { y: 0 },
                  hover: { y: -6 },
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Card Background with Glassmorphism */}
                <div
                  className="relative p-8 md:p-10 rounded-2xl h-full overflow-hidden flex flex-col justify-between"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(15, 23, 42, 0.78), rgba(15, 23, 42, 0.55))",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(14,165,233,0.16)",
                  }}
                >
                  {/* Animated Border Gradient */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(14,165,233,0.35) 0%, rgba(16,185,129,0.35) 50%, rgba(14,165,233,0.35) 100%)",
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
                      background:
                        "radial-gradient(ellipse at top left, rgba(14,165,233,0.14) 0%, transparent 55%)",
                    }}
                  />

                  {/* Top Content */}
                  <div className="relative z-10">
                    {/* Header with Number and Icon */}
                    <div className="flex items-start justify-between mb-6">
                      <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500/35 to-emerald-500/35">
                        {solution.number}
                      </span>
                      <motion.div
                        className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(14,165,233,0.15), rgba(16,185,129,0.1))",
                          boxShadow: "0 0 28px rgba(14,165,233,0.15)",
                        }}
                        whileHover={{
                          scale: 1.08,
                          rotate: 4,
                        }}
                        transition={{ duration: 0.25 }}
                      >
                        {solution.icon}
                      </motion.div>
                    </div>

                    {/* Title with Gradient Reveal on Hover */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-emerald-300 transition-all duration-300">
                      {solution.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-300 leading-relaxed text-sm md:text-base group-hover:text-slate-200 transition-colors duration-300">
                      {solution.description}
                    </p>
                  </div>

                  {/* Bottom Outcome Pill + Accent Line */}
                  <div className="relative z-10 mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 border border-cyan-400/20 text-cyan-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {solution.badge}
                    </span>

                    <motion.div
                      className="h-[2px] bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full"
                      initial={{ width: "0%", opacity: 0 }}
                      variants={{
                        rest: { width: "0%", opacity: 0 },
                        hover: { width: "28%", opacity: 1 },
                      }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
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
