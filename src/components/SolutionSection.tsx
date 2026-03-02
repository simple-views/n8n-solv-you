import { Workflow, Shield, IndianRupee, Settings } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const solutions = [
  {
    icon: Workflow,
    title: "Automated Email Workflows",
    description: "Auto-replies, follow-ups, and notifications — all running on autopilot.",
  },
  {
    icon: Shield,
    title: "Centralized Customer Support",
    description: "Every query tracked, routed, and resolved through a single system.",
  },
  {
    icon: IndianRupee,
    title: "Cost-Effective Automation",
    description: "Custom workflows that replace expensive SaaS subscriptions.",
  },
  {
    icon: Settings,
    title: "Tailored to Your Business",
    description: "No one-size-fits-all. Every workflow is built for your specific needs.",
  },
];

const SolutionSection = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">The Solution</span>
            <h2 className="section-heading mt-3 text-foreground">
              I Build Automation That <span className="gradient-text">Actually Works</span>
            </h2>
            <p className="section-subheading mt-4 mx-auto">
              Using n8n and smart workflow design, I create systems that handle the repetitive work — so you don't have to.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <ScrollReveal key={solution.title} delay={index * 0.1}>
              <motion.div
                className="card-elevated p-6 text-center h-full group cursor-pointer"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors duration-300"
                  whileHover={{ rotate: -10, scale: 1.15 }}
                  transition={{ duration: 0.3 }}
                >
                  <solution.icon className="h-7 w-7 text-accent" />
                </motion.div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{solution.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{solution.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
