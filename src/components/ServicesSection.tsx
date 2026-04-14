import { Mail, Headphones, Play, Zap, Shield, Users, Brain, Bell, FileEdit, ArrowUpDown, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface Feature {
  keyword: string;
  detail: string;
  icon: typeof Mail;
}

interface ServiceData {
  icon: typeof Mail;
  title: string;
  description: string;
  features: Feature[];
  videoId?: string;
  stats: { value: string; label: string }[];
  cta: string;
}

const services: ServiceData[] = [
  {
    icon: Mail,
    title: "Smart Email Automation",
    description:
      "Our AI-powered system automatically reads, sorts, and takes action on every email — ensuring instant answers while your team focuses on high-value work.",
    features: [
      {
        keyword: "Intelligent Department Sorting",
        detail:
          'The system instantly identifies the "intent" of every email — separating routine questions, new sales leads, and urgent problems. No more manual sorting.',
        icon: ArrowUpDown,
      },
      {
        keyword: 'Instant "Always-On" Replies',
        detail:
          "For common queries, the AI uses your specific business knowledge to send a professional, accurate response immediately. Active 24/7.",
        icon: Brain,
      },
      {
        keyword: "Real-Time Team Notifications",
        detail:
          'Important updates like new sales inquiries or billing issues are instantly flagged and sent via Slack or Email. Never miss a lead.',
        icon: Bell,
      },
      {
        keyword: "Smart Crisis Drafting",
        detail:
          "For complex or high-priority issues, the AI prepares a ready-to-send draft based on context. You only review and click send.",
        icon: FileEdit,
      },
    ],
    videoId: undefined,
    stats: [
      { value: "100%", label: "Emails Sorted" },
      { value: "24/7", label: "Processing" },
      { value: "Zero", label: "Backlog" },
    ],
    cta: "See System Architecture",
  },
  {
    icon: Headphones,
    title: "AI-Powered Support System",
    description:
      "Our RAG-powered AI delivers instant, factual answers 24/7. Our system resolves most queries automatically, with Human escalation when needed.",
    features: [
      {
        keyword: "RAG-Powered Accuracy",
        detail:
          "Unlike basic bots, our AI retrieves real facts from your documents to provide 100% brand-accurate responses.",
        icon: Shield,
      },
      {
        keyword: "Seamless n8n Orchestration",
        detail:
          "Connect CRM, WhatsApp, and Email into one unified business workflow.",
        icon: Zap,
      },
      {
        keyword: "Smart Human Handoff",
        detail:
          "Complex issues are immediately routed to your staff with all the context they need to resolve them fast.",
        icon: Users,
      },
    ],
    videoId: "C2uvwfV37mU",
    stats: [
      { value: "Instant", label: "Responses" },
      { value: "24/7", label: "Availability" },
      { value: "Zero", label: "Customers Left Waiting" },
    ],
    cta: "View Live Demo",
  },
];

const ServiceCard = ({ service, index }: { service: ServiceData; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);

  return (
    <ScrollReveal delay={index * 0.2}>
      <motion.div
        className="group relative rounded-2xl overflow-hidden h-full"
        whileHover="hover"
        initial="rest"
        animate="rest"
        variants={{
          rest: { y: 0 },
          hover: { y: -8 },
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Card body */}
        <div
          className="relative h-full overflow-hidden rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.5))",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(14,165,233,0.15)",
          }}
        >
          {/* Animated border on hover */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: "linear-gradient(135deg, rgba(14,165,233,0.3) 0%, rgba(99,102,241,0.3) 50%, rgba(14,165,233,0.3) 100%)",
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

          {/* Inner glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at top left, rgba(14,165,233,0.12) 0%, transparent 50%)",
            }}
          />

          {/* Floating orb */}
          <motion.div
            className="absolute -top-24 -right-24 w-56 h-56 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
              filter: "blur(30px)",
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Top accent line */}
          <motion.div
            className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.2 }}
          />

          {/* ===== COLLAPSED STATE ===== */}
          <div className="relative z-10 p-8 md:p-10">
            {/* Icon + Badge */}
            <div className="flex items-center justify-between mb-8">
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(14,165,233,0.15), rgba(99,102,241,0.1))",
                  boxShadow: "0 0 30px rgba(14,165,233,0.15)",
                  border: "1px solid rgba(14,165,233,0.2)",
                }}
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ duration: 0.3 }}
              >
                <service.icon className="h-7 w-7 text-cyan-400" strokeWidth={1.8} />
              </motion.div>
              <motion.span
                className="text-xs font-semibold px-4 py-1.5 rounded-full"
                style={{
                  background: "linear-gradient(135deg, rgba(14,165,233,0.12), rgba(99,102,241,0.08))",
                  border: "1px solid rgba(14,165,233,0.2)",
                  color: "#67e8f9",
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                ⚡ AI-Powered
              </motion.span>
            </div>

            {/* Title */}
            <h3 className="text-2xl md:text-[1.75rem] font-bold text-white mb-4 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-blue-300 transition-all duration-300">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed text-[0.95rem] line-clamp-3 min-h-[4.5rem] group-hover:text-gray-300 transition-colors duration-300">
              {service.description}
            </p>

            {/* Stats Row */}
            <motion.div
              className="grid grid-cols-3 gap-3 mt-8 p-5 rounded-xl"
              style={{
                background: "linear-gradient(135deg, rgba(14,165,233,0.06), rgba(99,102,241,0.04))",
                border: "1px solid rgba(14,165,233,0.1)",
              }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {service.stats.map((stat, sIndex) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + sIndex * 0.1 }}
                >
                  <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.button
              onClick={() => setExpanded(!expanded)}
              className="mt-8 w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-sm text-white transition-all duration-300"
              style={{
                background: expanded
                  ? "linear-gradient(135deg, rgba(14,165,233,0.2), rgba(99,102,241,0.15))"
                  : "linear-gradient(135deg, #0ea5e9, #6366f1)",
                border: expanded ? "1px solid rgba(14,165,233,0.3)" : "none",
                boxShadow: expanded ? "none" : "0 0 30px rgba(14,165,233,0.25)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {expanded ? "Close Details" : service.cta}
              <motion.div
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="h-4 w-4" />
              </motion.div>
            </motion.button>
          </div>

          {/* ===== EXPANDED STATE ===== */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="overflow-hidden"
              >
                <div className="px-8 md:px-10 pb-8 md:pb-10">
                  <div
                    className="rounded-2xl p-6 md:p-8 space-y-5"
                    style={{
                      background: "linear-gradient(135deg, rgba(14,165,233,0.04), rgba(99,102,241,0.03))",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(14,165,233,0.12)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/30 to-transparent" />
                      <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                        System Details
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-l from-cyan-500/30 to-transparent" />
                    </div>

                    {/* Feature list */}
                    <ul className="space-y-4">
                      {service.features.map((feature, fIndex) => (
                        <motion.li
                          key={feature.keyword}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-cyan-500/[0.05] transition-colors duration-200"
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + fIndex * 0.1 }}
                        >
                          <div
                            className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                            style={{
                              background: "linear-gradient(135deg, rgba(14,165,233,0.12), rgba(99,102,241,0.08))",
                              border: "1px solid rgba(14,165,233,0.2)",
                            }}
                          >
                            <feature.icon className="h-4 w-4 text-cyan-400" strokeWidth={2.2} />
                          </div>
                          <div>
                            <span className="font-semibold text-white text-sm">
                              {feature.keyword}
                            </span>
                            <p className="text-gray-400 text-sm mt-0.5 leading-relaxed">
                              {feature.detail}
                            </p>
                          </div>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Video */}
                    {service.videoId && (
                      <motion.div
                        className="mt-4 rounded-xl overflow-hidden shadow-sm"
                        style={{ border: "1px solid rgba(14,165,233,0.2)" }}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        {playingVideo ? (
                          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                            <iframe
                              className="absolute inset-0 w-full h-full"
                              src={`https://www.youtube.com/embed/${service.videoId}?autoplay=1`}
                              title={service.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        ) : (
                          <button
                            onClick={() => setPlayingVideo(true)}
                            className="relative w-full group/video cursor-pointer"
                          >
                            <img
                              src={`https://img.youtube.com/vi/${service.videoId}/hqdefault.jpg`}
                              alt={`${service.title} demo video`}
                              className="w-full aspect-video object-cover"
                            />
                            <div className="absolute inset-0 bg-[#020617]/60 flex items-center justify-center group-hover/video:bg-[#020617]/40 transition-colors duration-300">
                              <motion.div
                                className="w-16 h-16 rounded-full flex items-center justify-center"
                                style={{
                                  background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                                  boxShadow: "0 0 30px rgba(14,165,233,0.4)",
                                }}
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.95 }}
                                animate={{
                                  boxShadow: [
                                    "0 0 0 0 rgba(14,165,233,0.3)",
                                    "0 0 0 16px rgba(14,165,233,0)",
                                    "0 0 0 0 rgba(14,165,233,0.3)",
                                  ],
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                              >
                                <Play className="h-7 w-7 text-white ml-1" fill="currentColor" />
                              </motion.div>
                            </div>
                            <span className="absolute bottom-3 left-3 text-xs font-medium text-white bg-[#020617]/70 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                              ▶ Watch Demo
                            </span>
                          </button>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </ScrollReveal>
  );
};

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-32 overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[900px] h-[900px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, rgba(99,102,241,0.06) 40%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [0, 45, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
            top: "15%",
            left: "8%",
            filter: "blur(40px)",
          }}
          animate={{
            x: [0, 40, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute w-[250px] h-[250px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.10) 0%, transparent 70%)",
            bottom: "10%",
            right: "12%",
            filter: "blur(35px)",
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, -25, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14,165,233,0.5) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <motion.span
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Services
              </span>
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              What I Can Do{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                for You
              </span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Two core AI-powered services designed to eliminate manual work and keep your
              business running smoothly — 24/7.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
