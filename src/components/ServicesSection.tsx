import { Mail, Headphones, CheckCircle2, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface Feature {
  keyword: string;
  detail: string;
}

const services = [
  {
    icon: Mail,
    title: "Email Automation",
    description:
      "End-to-end email workflow automation that handles your communication on autopilot.",
    features: [
      { keyword: "Smart Auto-Replies", detail: "Contextual responses based on email content" },
      { keyword: "Follow-Up Sequences", detail: "Scheduled drip campaigns that nurture leads automatically" },
      { keyword: "Real-Time Alerts", detail: "Instant notifications so nothing slips through the cracks" },
      { keyword: "Deep Integrations", detail: "Works with Gmail, Sheets, Forms & more out of the box" },
    ] as Feature[],
    videoId: undefined as string | undefined,
  },
  {
    icon: Headphones,
    title: "Your 24/7 AI Support Expert",
    description:
      "Stop losing customers due to slow response times. Our RAG-powered AI delivers instant, factual answers from your knowledge base — resolving up to 80% of queries automatically.",
    features: [
      {
        keyword: "RAG-Powered Accuracy",
        detail:
          "Unlike basic bots, our AI retrieves real facts from your documents to provide 100% brand-accurate responses",
      },
      {
        keyword: "Seamless n8n Orchestration",
        detail:
          "Connect CRM, WhatsApp, and Email into one unified business workflow",
      },
      {
        keyword: "Smart Human Handoff",
        detail:
          "Let AI take care of the repetitive, common queries. Our intelligent n8n workflow ensures that complex issues are immediately routed to your staff with all the context they need to resolve them fast.",
      },
    ] as Feature[],
    videoId: "C2uvwfV37mU",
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
                className="relative h-full rounded-2xl border border-border/60 bg-gradient-to-b from-card to-secondary/30 p-8 md:p-10 overflow-hidden transition-shadow duration-300 group"
                style={{
                  boxShadow:
                    "0 4px 24px -6px hsl(210 100% 50% / 0.06), 0 1px 3px hsl(220 30% 12% / 0.04)",
                }}
                whileHover={{
                  y: -6,
                  boxShadow:
                    "0 20px 50px -12px hsl(210 100% 50% / 0.15), 0 4px 12px hsl(220 30% 12% / 0.06)",
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {/* Top accent bar */}
                <motion.div
                  className="absolute top-0 left-0 h-1 rounded-t-2xl bg-gradient-to-r from-accent via-accent/70 to-accent/30"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                />

                {/* Icon */}
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-8 group-hover:bg-accent/15 transition-colors duration-300"
                  whileHover={{ scale: 1.08, rotate: -3 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <service.icon className="h-8 w-8 text-accent" strokeWidth={1.8} />
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl md:text-[1.65rem] font-bold text-foreground mb-3 tracking-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-8 leading-relaxed text-[0.95rem]">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-5">
                  {service.features.map((feature, fIndex) => (
                    <motion.li
                      key={feature.keyword}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + fIndex * 0.1 }}
                    >
                      <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center">
                        <CheckCircle2 className="h-4 w-4 text-accent" strokeWidth={2.5} />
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
                    className="mt-8 rounded-xl overflow-hidden border border-border/40"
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
                          >
                            <Play className="h-7 w-7 text-accent-foreground ml-1" fill="currentColor" />
                          </motion.div>
                        </div>
                        <span className="absolute bottom-3 left-3 text-xs font-medium text-foreground bg-background/80 px-3 py-1 rounded-full backdrop-blur-sm">
                          Watch Demo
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
