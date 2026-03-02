import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    title: "Email Automation for Small Business",
    problem: "A retail business was spending 3+ hours daily replying to order inquiries manually.",
    solution: "Built an automated email workflow using n8n — auto-replies to order queries, follow-up reminders, and delivery notifications.",
    result: "Reduced email response time by 90% and freed up 15+ hours per week.",
    tags: ["Email", "n8n", "Gmail", "Google Sheets"],
  },
  {
    title: "Customer Support Workflow",
    problem: "A service company had no tracking system — customer complaints were getting lost in inboxes.",
    solution: "Created an automated support pipeline: emails auto-converted to tickets, routed to the right person, with status updates sent to customers.",
    result: "Zero missed queries. Average resolution time dropped from 48 hours to 6 hours.",
    tags: ["Support", "n8n", "Ticketing", "Notifications"],
  },
];

const PortfolioSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Portfolio</span>
            <h2 className="section-heading mt-3 text-foreground">Real-World Results</h2>
            <p className="section-subheading mt-4 mx-auto">
              Here's how automation has transformed real businesses.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <motion.div
                className="card-elevated overflow-hidden h-full"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated header bar */}
                <motion.div
                  className="h-2 cta-gradient"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                />
                <div className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">{project.title}</h3>

                  <div className="space-y-4">
                    {[
                      { label: "Problem", value: project.problem, color: "text-destructive" },
                      { label: "Solution", value: project.solution, color: "text-accent" },
                      { label: "Result", value: project.result, color: "text-accent", bold: true },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                      >
                        <span className={`text-xs font-semibold ${item.color} uppercase tracking-wider`}>{item.label}</span>
                        <p className={`text-sm mt-1 ${item.bold ? "text-foreground font-medium" : "text-muted-foreground"}`}>{item.value}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + tagIndex * 0.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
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
