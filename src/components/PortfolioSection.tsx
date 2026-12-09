import { motion } from "framer-motion";
import { CheckCircle2, Sparkles, ArrowUpRight, AlertCircle, Zap, Trophy } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    client: "MAATECHNO IT SOLUTIONS PRIVATE LIMITED",
    badge: "Live Production System",
    title: "WhatsApp Customer Support & Lead Automation System",
    metrics: [
      { value: "< 5 Sec", label: "Instant Reply" },
      { value: "24/7", label: "Always Active" },
      { value: "10", label: "Services Handled" },
    ],
    problem:
      "A growing IT & infrastructure company needed a fast way to answer customer questions across 10 different services without manual delays. Slow replies after office hours or during busy workdays risked losing serious B2B and infrastructure inquiries.",
    solution:
      "Built an automated WhatsApp support system that understands every service category, replies accurately in seconds, captures buyer details automatically, and alerts the team whenever a hot inquiry needs human attention.",
    result:
      "Response time dropped to seconds, 24/7 inquiry handling is live, manual follow-up effort is drastically reduced, and serious buyer details are captured automatically.",
    tags: ["Instant Replies", "24/7 Live", "Zero Manual Effort", "Auto Lead Capture"],
  },
];

const PortfolioSection = () => {
  const isSingle = projects.length === 1;

  return (
    <section id="portfolio" className="section-padding bg-slate-50/70">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="section-heading mt-3 text-slate-900">
              Real-World Results
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-slate-600">
              See how custom WhatsApp automation handles real customer inquiries around the clock.
            </p>
          </div>
        </ScrollReveal>

        <div className={isSingle ? "max-w-3xl mx-auto" : "grid md:grid-cols-2 gap-8"}>
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <motion.div
                className="bg-white rounded-3xl overflow-hidden h-full border border-slate-200/90 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)]"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Top gradient accent bar */}
                <motion.div
                  className="h-2 cta-gradient"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                />

                <div className="p-6 sm:p-10">
                  {/* Client & Live Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                      <Sparkles className="w-3.5 h-3.5" />
                      {project.client}
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {project.badge}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 leading-snug tracking-tight mb-6">
                    {project.title}
                  </h3>

                  {/* Quick Impact Metrics Strip */}
                  <div className="grid grid-cols-3 gap-3 mb-7 p-3.5 sm:p-4 rounded-2xl bg-slate-900 text-white">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="text-center">
                        <div className="text-lg sm:text-xl font-extrabold text-cyan-400">
                          {metric.value}
                        </div>
                        <div className="text-[11px] sm:text-xs font-medium text-slate-300 mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Problem / Solution / Result Blocks */}
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase tracking-wider">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Problem
                      </div>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mt-1.5">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider">
                        <Zap className="w-3.5 h-3.5" />
                        Solution
                      </div>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mt-1.5">
                        {project.solution}
                      </p>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/80 border border-blue-200/80">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
                        <Trophy className="w-3.5 h-3.5" />
                        Result
                      </div>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-900 font-semibold mt-1.5">
                        {project.result}
                      </p>
                    </div>
                  </div>

                  {/* Footer Tags + CTA */}
                  <div className="mt-7 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-blue-600 transition-colors"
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
