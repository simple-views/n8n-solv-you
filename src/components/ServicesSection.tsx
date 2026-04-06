import { Mail, Headphones, CheckCircle2, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    icon: Mail,
    title: "Email Automation",
    description: "End-to-end email workflow automation that handles your communication on autopilot.",
    features: [
      "Smart auto-replies based on content",
      "Scheduled follow-up sequences",
      "Real-time notifications & alerts",
      "Integration with Gmail, Sheets, Forms & more",
    ],
    videoId: undefined as string | undefined,
  },
  {
    icon: Headphones,
    title: "Your 24/7 AI Support Expert",
    description: "Stop losing customers to slow response times. Our RAG-powered system delivers instant, factual answers from your own knowledge base, resolving 80% of queries without human intervention.",
    features: [
      "RAG-Powered Accuracy — Unlike basic bots, our AI retrieves real facts from your documents to provide 100% brand-accurate answers.",
      "Seamless n8n Orchestration — We connect your support directly to your CRM, WhatsApp, and Email for a unified business workflow.",
      "Smart Human Handoff — When a complex issue arises, the AI flawlessly escalates the ticket to your team with a full summary of the context.",
    ],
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
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Services</span>
            <h2 className="section-heading mt-3 text-foreground">What I Can Do for You</h2>
            <p className="section-subheading mt-4 mx-auto">
              Two core services designed to eliminate manual work and keep your business running smoothly.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.15}>
              <motion.div
                className="card-elevated p-8 md:p-10 h-full group relative overflow-hidden"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated accent line on top */}
                <motion.div
                  className="absolute top-0 left-0 h-1 bg-gradient-to-r from-accent to-accent/50"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                />

                <motion.div
                  className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                >
                  <service.icon className="h-7 w-7 text-accent" />
                </motion.div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <motion.li
                      key={feature}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + fIndex * 0.1 }}
                    >
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 text-sm">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {service.videoId && (
                  <motion.div
                    className="mt-6 rounded-xl overflow-hidden border border-border/50"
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
                        <span className="absolute bottom-3 left-3 text-xs font-medium text-foreground bg-background/80 px-3 py-1 rounded-full">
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
