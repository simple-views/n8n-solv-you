import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const problems = [
  {
    number: "01",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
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
    title: "Answering the Same Questions All Day",
    description:
      '"Price?", "Details?", "Location?", "Availability?" — you and your team waste hours every day typing the exact same replies on WhatsApp and email instead of focusing on real work and closing deals.',
  },
  {
    number: "02",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <defs>
          <linearGradient id="glow2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="url(#glow2)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="9" cy="7" r="4" stroke="url(#glow2)" strokeWidth="2" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="url(#glow2)" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 11l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" stroke="url(#glow2)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Losing Buyers When You're Busy or Offline",
    description:
      "Genuine customers don't wait. When someone messages during a busy afternoon, after office hours, or on a Sunday, a slow reply means they simply message your competitor next.",
  },
  {
    number: "03",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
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
    title: "Serious Leads Buried in Messy Chats & Inboxes",
    description:
      "High-value inquiries get mixed up with casual questions and routine emails. Without a system to sort and capture them, good leads slip through the cracks and follow-ups get forgotten.",
  },
  {
    number: "04",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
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
    title: "Everything Slows Down When Volume Spikes",
    description:
      "When your business relies on manual replies, every new inquiry adds more pressure. The moment you or your staff get busy—or someone is on leave—response times drop and customer experience suffers.",
  },
];

const ProblemsSection = () => {
  return (
    <section
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-32 overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hue-shift">
        <motion.div
          className="absolute w-[900px] h-[900px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, rgba(239,68,68,0.06) 40%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(239,68,68,0.12) 0%, transparent 70%)",
            top: "10%",
            left: "5%",
            filter: "blur(40px)",
          }}
          animate={{
            x: [0, 60, 0],
            y: [0, 40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute w-[250px] h-[250px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(249,115,22,0.10) 0%, transparent 70%)",
            bottom: "15%",
            right: "10%",
            filter: "blur(35px)",
          }}
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)`,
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
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                The Problem
              </span>
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              Is Your Business Stuck in{" "}
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-rose-400 bg-clip-text text-transparent">
                Manual Mode?
              </span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-gray-300 max-w-2xl mx-auto font-medium leading-relaxed">
              These are the everyday bottlenecks that quietly cost you time and customers. If this feels familiar, you are losing more than just hours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <ScrollReveal key={problem.title} delay={index * 0.15}>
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
                <div
                  className="relative p-8 md:p-10 rounded-2xl h-full overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.5))",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(249,115,22,0.15)",
                  }}
                >
                  {/* Animated Border Gradient on Hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: "linear-gradient(135deg, rgba(249,115,22,0.25) 0%, rgba(239,68,68,0.25) 50%, rgba(249,115,22,0.25) 100%)",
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

                  {/* Inner Glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: "radial-gradient(ellipse at top left, rgba(249,115,22,0.12) 0%, transparent 50%)",
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500/30 to-red-500/30">
                        {problem.number}
                      </span>
                      <motion.div
                        className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                        style={{
                          background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(239,68,68,0.1))",
                          boxShadow: "0 0 30px rgba(249,115,22,0.15)",
                        }}
                        whileHover={{
                          scale: 1.1,
                          rotate: -5,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {problem.icon}
                      </motion.div>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-300 group-hover:to-red-300 transition-all duration-300">
                      {problem.title}
                    </h3>

                    <p className="text-gray-300/85 leading-relaxed text-sm md:text-base group-hover:text-gray-200 transition-colors duration-300">
                      {problem.description}
                    </p>

                    {/* Bottom Accent Line */}
                    <motion.div
                      className="mt-6 h-[2px] bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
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

export default ProblemsSection;
