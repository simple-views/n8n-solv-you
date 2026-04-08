import { Mail, Headphones, Play, Zap, Shield, Users, Brain, Bell, FileEdit, ArrowUpDown } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface Feature {
  keyword: string;
  detail: string;
  icon: typeof Mail;
}

const services = [
  {
    icon: Mail,
    title: "Smart Email Automation",
    description:
      "Stop letting your inbox control your day. Our AI-powered system automatically reads, sorts, and takes action on every email — ensuring your customers get instant answers while your team only focuses on high-value work.",
    features: [
      {
        keyword: "Intelligent Department Sorting",
        detail:
          "The system instantly identifies the \"intent\" of every email — separating routine questions, new sales leads, and urgent problems. No more manual sorting; every message reaches the right person in seconds.",
        icon: ArrowUpDown,
      },
      {
        keyword: "Instant \"Always-On\" Replies",
        detail:
          "For common customer queries, the AI uses your specific business knowledge to send a professional, accurate response immediately. Your business stays active 24/7, even when your team is away.",
        icon: Brain,
      },
      {
        keyword: "Real-Time Team Notifications",
        detail:
          "Important updates like new sales inquiries or billing issues are instantly flagged and sent to your team via Slack or Email. You never miss a lead or a payment because of a \"messy inbox.\"",
        icon: Bell,
      },
      {
        keyword: "Smart Crisis Drafting",
        detail:
          "For complex or high-priority issues, the AI doesn't just wait — it prepares a ready-to-send draft based on the context. You skip the research and typing; you only review and give the final click.",
        icon: FileEdit,
      },
    ] as Feature[],
    videoId: undefined as string | undefined,
    highlight: true,
    stats: [
      { value: "100%", label: "Emails Sorted" },
      { value: "24/7", label: "Processing" },
      { value: "Zero", label: "Backlog" },
    ],
  },
  {
    icon: Headphones,
    title: "Your 24/7 AI Support Expert",
    description:
      "Nowadays, customers don't like to wait. A slow reply often means a lost sale. Our AI handles 80% of common questions instantly using your business data. For complex cases, it alerts your team immediately—so you get the speed of AI with the trust of your human team.",
    features: [
      {
        keyword: "RAG-Powered Accuracy",
        detail:
          "Unlike basic bots, our AI retrieves real facts from your documents to provide 100% brand-accurate responses",
        icon: Shield,
      },
      {
        keyword: "Seamless n8n Orchestration",
        detail:
          "Connect CRM, WhatsApp, and Email into one unified business workflow",
        icon: Zap,
      },
      {
        keyword: "Smart Human Handoff",
        detail:
          "Let AI take care of the repetitive, common queries. Our intelligent n8n workflow ensures that complex issues are immediately routed to your staff with all the context they need to resolve them fast.",
        icon: Users,
      },
    ] as Feature[],
    videoId: "C2uvwfV37mU",
    highlight: true,
    stats: [
      { value: "Instant", label: "Responses" },
      { value: "24/7", label: "Availability" },
      { value: "Zero", label: "Customers Left Waiting" },
    ],
  },
];

const ServicesSection = () => {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Services
            </span>
            <h2 className="section-heading mt-3 text-foreground">
              AI-Powered Support System
            </h2>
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
            <ScrollReveal key={service.title} delay={index * 0.15}>
              <motion.div
                className={`relative h-full rounded-2xl border overflow-hidden transition-shadow duration-300 group ${
                  service.highlight
                    ? "border-accent/30 bg-gradient-to-br from-card via-card to-accent/[0.04] p-8 md:p-10"
                    : "border-border/60 bg-gradient-to-b from-card to-secondary/30 p-8 md:p-10"
                }`}
                style={{
                  boxShadow: service.highlight
                    ? "0 4px 32px -6px hsl(210 100% 50% / 0.1), 0 1px 3px hsl(220 30% 12% / 0.04)"
                    : "0 4px 24px -6px hsl(210 100% 50% / 0.06), 0 1px 3px hsl(220 30% 12% / 0.04)",
                }}
                whileHover={{
                  y: -6,
                  boxShadow: service.highlight
                    ? "0 20px 60px -12px hsl(210 100% 50% / 0.22), 0 4px 16px hsl(220 30% 12% / 0.06)"
                    : "0 20px 50px -12px hsl(210 100% 50% / 0.15), 0 4px 12px hsl(220 30% 12% / 0.06)",
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {/* Top accent bar - wider & animated glow for highlight */}
                <motion.div
                  className={`absolute top-0 left-0 rounded-t-2xl bg-gradient-to-r from-accent via-accent/70 to-accent/30 ${
                    service.highlight ? "h-1.5" : "h-1"
                  }`}
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                />

                {/* Floating glow orb for highlight card */}
                {service.highlight && (
                  <motion.div
                    className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-accent/[0.06] blur-3xl pointer-events-none"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}

                {/* Icon + Badge row */}
                <div className="flex items-center justify-between mb-8">
                  <motion.div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                      service.highlight
                        ? "bg-accent/15 border border-accent/30 group-hover:bg-accent/20"
                        : "bg-accent/10 border border-accent/20 group-hover:bg-accent/15"
                    }`}
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <service.icon className="h-8 w-8 text-accent" strokeWidth={1.8} />
                  </motion.div>

                  {service.highlight && (
                    <motion.span
                      className="text-xs font-semibold text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                    >
                      ⚡ Most Popular
                    </motion.span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-[1.65rem] font-bold text-foreground mb-3 tracking-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed text-[0.95rem]">
                  {service.description}
                </p>

                {/* Stats Row for highlight card */}
                {service.stats.length > 0 && (
                  <motion.div
                    className="grid grid-cols-3 gap-3 mb-8 p-4 rounded-xl bg-accent/[0.04] border border-accent/10"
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
                )}

                {/* Features */}
                <ul className="space-y-5">
                  {service.features.map((feature, fIndex) => (
                    <motion.li
                      key={feature.keyword}
                      className={`flex items-start gap-3 p-3 rounded-xl transition-colors duration-200 ${
                        service.highlight ? "hover:bg-accent/[0.04]" : ""
                      }`}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + fIndex * 0.12 }}
                    >
                      <div className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                        service.highlight
                          ? "bg-accent/10 border border-accent/20"
                          : "bg-accent/10"
                      }`}>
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

                {/* Video */}
                {service.videoId && (
                  <motion.div
                    className="mt-8 rounded-xl overflow-hidden border border-accent/20 shadow-sm"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    {playingVideo === service.videoId ? (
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
                        onClick={() => setPlayingVideo(service.videoId!)}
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
                            animate={{ boxShadow: ["0 0 0 0 hsl(210 100% 50% / 0.3)", "0 0 0 12px hsl(210 100% 50% / 0)", "0 0 0 0 hsl(210 100% 50% / 0.3)"] }}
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
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
