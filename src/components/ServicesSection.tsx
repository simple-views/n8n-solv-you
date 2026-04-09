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
      "Our RAG-powered AI delivers instant, factual answers 24/7. Our system resolves most queries automatically, with a seamless handoff to your team whenever a human touch is needed.",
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
    <ScrollReveal delay={index * 0.15}>
      <motion.div
        className="relative rounded-2xl border border-accent/30 bg-gradient-to-br from-card via-card to-accent/[0.04] overflow-hidden transition-shadow duration-300 group"
        style={{
          boxShadow: "0 4px 32px -6px hsl(var(--accent) / 0.1), 0 1px 3px hsl(220 30% 12% / 0.04)",
        }}
        whileHover={{
          y: -4,
          boxShadow: "0 20px 60px -12px hsl(var(--accent) / 0.2), 0 4px 16px hsl(220 30% 12% / 0.06)",
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* Top accent bar */}
        <motion.div
          className="absolute top-0 left-0 h-1.5 rounded-t-2xl bg-gradient-to-r from-accent via-accent/70 to-accent/30"
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.2 }}
        />

        {/* Floating glow orb */}
        <motion.div
          className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-accent/[0.06] blur-3xl pointer-events-none"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ===== COLLAPSED STATE ===== */}
        <div className="p-8 md:p-10">
          {/* Icon + Badge */}
          <div className="flex items-center justify-between mb-6">
            <motion.div
              className="w-14 h-14 rounded-2xl flex items-center justify-center bg-accent/15 border border-accent/30 group-hover:bg-accent/20 transition-colors duration-300"
              whileHover={{ scale: 1.08, rotate: -3 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <service.icon className="h-7 w-7 text-accent" strokeWidth={1.8} />
            </motion.div>
            <motion.span
              className="text-xs font-semibold text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              ⚡ AI-Powered
            </motion.span>
          </div>

          {/* Title */}
          <h3 className="text-2xl md:text-[1.65rem] font-bold text-foreground mb-3 tracking-tight">
            {service.title}
          </h3>

          {/* Description - fixed to 3 lines */}
          <p className="text-muted-foreground leading-relaxed text-[0.95rem] line-clamp-3 min-h-[4.5rem]">
            {service.description}
          </p>

          {/* Stats Row */}
          <motion.div
            className="grid grid-cols-3 gap-3 mt-6 p-4 rounded-xl bg-accent/[0.04] border border-accent/10"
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
                <div className="text-xl md:text-2xl font-bold text-accent">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.button
            onClick={() => setExpanded(!expanded)}
            className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm text-accent-foreground bg-accent hover:bg-accent/90 transition-colors duration-200 shadow-lg shadow-accent/20"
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
                {/* Glassmorphism container */}
                <div className="rounded-2xl border border-accent/15 bg-accent/[0.03] backdrop-blur-xl p-6 md:p-8 space-y-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
                    <span className="text-xs font-semibold text-accent uppercase tracking-widest">
                      System Details
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-l from-accent/30 to-transparent" />
                  </div>

                  {/* Feature list */}
                  <ul className="space-y-4">
                    {service.features.map((feature, fIndex) => (
                      <motion.li
                        key={feature.keyword}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-accent/[0.05] transition-colors duration-200"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + fIndex * 0.1 }}
                      >
                        <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center bg-accent/10 border border-accent/20">
                          <feature.icon className="h-4 w-4 text-accent" strokeWidth={2.2} />
                        </div>
                        <div>
                          <span className="font-semibold text-foreground text-sm">
                            {feature.keyword}
                          </span>
                          <p className="text-muted-foreground text-sm mt-0.5 leading-relaxed">
                            {feature.detail}
                          </p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Video (only in expanded) */}
                  {service.videoId && (
                    <motion.div
                      className="mt-4 rounded-xl overflow-hidden border border-accent/20 shadow-sm"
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
                          <div className="absolute inset-0 bg-background/40 flex items-center justify-center group-hover/video:bg-background/20 transition-colors duration-300">
                            <motion.div
                              className="w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-lg"
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.95 }}
                              animate={{
                                boxShadow: [
                                  "0 0 0 0 hsl(var(--accent) / 0.3)",
                                  "0 0 0 12px hsl(var(--accent) / 0)",
                                  "0 0 0 0 hsl(var(--accent) / 0.3)",
                                ],
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              <Play className="h-7 w-7 text-accent-foreground ml-1" fill="currentColor" />
                            </motion.div>
                          </div>
                          <span className="absolute bottom-3 left-3 text-xs font-medium text-foreground bg-background/80 px-3 py-1 rounded-full backdrop-blur-sm">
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
      </motion.div>
    </ScrollReveal>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Services
            </span>
            <h2 className="section-heading mt-3 text-foreground">
              What I Can Do for You
            </h2>
            <p className="section-subheading mt-4 mx-auto">
              Two core services designed to eliminate manual work and keep your
              business running smoothly.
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
