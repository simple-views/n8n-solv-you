import { motion } from "framer-motion";
import { CheckCircle2, Sparkles, ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    client: "MAATECHNO IT Solutions Private Limited",
    badge: "Live Production System",
    title: "WhatsApp Customer Support & Lead Automation System",
    problem:
      "A growing IT & infrastructure company needed a fast way to answer customer questions across 10 different product categories without manual delays. When customers messaged after office hours or during busy workdays, slow replies risked serious B2B and infrastructure inquiries going cold.",
    solution:
      "Built an automated WhatsApp support system that understands each product category, answers queries accurately in seconds, collects buyer details automatically, and escalates to a human or alerts the team whenever a hot inquiry needs personal attention.",
    result:
      "Response time dropped to seconds, 24/7 inquiry handling is live, manual follow-up effort is drastically reduced, and serious buyer details are captured automatically.",
    tags: ["Instant Replies", "24/7 Live", "Zero Manual Effort", "Auto Lead Capture"],
  },
];

const PortfolioSection = () => {
  const isSingle = projects.length === 1;

  return (
    <section id="portfolio" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="section-heading mt-3 text-foreground">
              Real-World Results
            </h2>
            <p className="section-subheading mt-4 mx-auto">
              See how custom WhatsApp automation handles real customer inquiries around the clock.
            </p>
          </div>
        </ScrollReveal>

        <div
          className={
            isSingle
              ? "max-w-3xl mx-auto"
              : "grid md:grid-cols-2 gap-8"
          }
        >
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <motion.div
                className="card-elevated overflow-hidden h-full border border-slate-200/80 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)]"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated top gradient bar */}
                <motion.div
                  className="h-2 cta-gradient"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                />

                <div className="p-7 sm:p-10">
                  {/* Client & Live Status Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                      <Sparkles className="w-3.5 h-3.5" />
                      {project.client}
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {project.badge}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-7">
                    {project.title}
                  </h3>

                  {/* Problem / Solution / Result Blocks */}
                  <div className="space-y-5">
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 }}
                      className="pl-4 border-l-2 border-destructive/40"
                    >
                      <span className="text-xs font-bold text-destructive uppercase tracking-wider">
                        Problem
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground mt-1.5">
                        {project.problem}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 }}
                      className="pl-4 border-l-2 border-accent/40"
                    >
                      <span className="text-xs font-bold text-accent uppercase tracking-wider">
                        Solution
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground mt-1.5">
                        {project.solution}
                      </p>
                    </motion.div>

                    {/* Highlighted Result Callout */}
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35 }}
                      className="p-4 sm:p-5 rounded-2xl bg-accent/[0.06] border border-accent/20"
                    >
                      <span className="text-xs font-bold text-accent uppercase tracking-wider">
                        Result
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-foreground font-semibold mt-1.5">
                        {project.result}
                      </p>
                    </motion.div>
                  </div>

                  {/* Outcome Tags + Subtle CTA */}
                  <div className="mt-7 pt-6 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent"
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + tagIndex * 0.05 }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-accent hover:underline underline-offset-4"
                    >
                      Want this for your business?
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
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

export default PortfolioSection;
