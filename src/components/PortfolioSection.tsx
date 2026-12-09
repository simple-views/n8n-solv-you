import { motion } from "framer-motion";
import { Building2, Check, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    client: "MAATECHNO IT Solution Pvt. Ltd.",
    badge: "Live Production System",
    title: "WhatsApp Customer Support & Lead Automation System",
    problem:
      "A growing IT & infrastructure company needed a fast way to answer customer questions across 10 different services without manual delays. Slow replies after office hours or during busy workdays risked losing serious B2B and infrastructure inquiries.",
    solution:
      "Built an automated WhatsApp support system that understands every service category, answers queries accurately in seconds, collects buyer details automatically, and alerts the team whenever a hot inquiry needs human attention.",
    result:
      "Response time dropped to seconds, 24/7 inquiry handling is live, manual follow-up effort is drastically reduced, and serious buyer details are captured automatically.",
    outcomes: [
      "Instant Replies in Seconds",
      "24/7 Automated Coverage",
      "Zero Manual Follow-Up Effort",
      "Auto Lead Capture & Alerts",
    ],
  },
];

const PortfolioSection = () => {
  const isSingle = projects.length === 1;

  return (
    <section id="portfolio" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="section-heading mt-3 text-foreground">
              Real-World Results
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600">
              See how custom WhatsApp automation handles real customer inquiries around the clock.
            </p>
          </div>
        </ScrollReveal>

        <div className={isSingle ? "max-w-3xl mx-auto" : "grid md:grid-cols-2 gap-8"}>
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <motion.div
                className="bg-white rounded-3xl overflow-hidden h-full border border-slate-200/90 shadow-[0_18px_45px_-15px_rgba(15,23,42,0.08)]"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                {/* Top gradient bar */}
                <motion.div
                  className="h-1.5 cta-gradient"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                />

                <div className="p-6 sm:p-9">
                  {/* Top Row: Exact Company Name (No Star) + Live Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 tracking-tight">
                      <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                      {project.client}
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {project.badge}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug tracking-tight mb-6">
                    {project.title}
                  </h3>

                  {/* Problem / Solution / Result */}
                  <div className="space-y-5">
                    <div className="pl-4 border-l-2 border-rose-400/70">
                      <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
                        Problem
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mt-1">
                        {project.problem}
                      </p>
                    </div>

                    <div className="pl-4 border-l-2 border-blue-500/60">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                        Solution
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mt-1">
                        {project.solution}
                      </p>
                    </div>

                    <div className="pl-4 border-l-2 border-emerald-500">
                      <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                        Result
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-900 font-semibold mt-1">
                        {project.result}
                      </p>
                    </div>
                  </div>

                  {/* Clean 2x2 Key Outcomes Grid */}
                  <div className="mt-7 pt-6 border-t border-slate-100">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Key Business Outcomes
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.outcomes.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50/90 border border-slate-200/70 text-xs sm:text-[13px] font-semibold text-slate-800"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600/10 text-blue-600 shrink-0">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer Bar */}
                <div className="px-6 sm:px-9 py-4 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm font-medium text-slate-600">
                    Want a similar WhatsApp system for your business?
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white cta-gradient shadow-sm hover:opacity-95 transition-opacity shrink-0"
                  >
                    Book Free Call
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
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
