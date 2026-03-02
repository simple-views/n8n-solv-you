import { motion } from "framer-motion";
import { Zap, GitBranch, Play, CheckCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  { icon: Zap, label: "Trigger", desc: "Email received, form submitted, or scheduled event" },
  { icon: GitBranch, label: "Logic", desc: "Route, filter, and process data intelligently" },
  { icon: Play, label: "Action", desc: "Send replies, create tickets, update records" },
  { icon: CheckCircle, label: "Result", desc: "Task completed, customer notified, data logged" },
];

const WorkflowSection = () => {
  return (
    <section className="section-padding bg-secondary/50 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">How It Works</span>
            <h2 className="section-heading mt-3 text-foreground">
              From Trigger to <span className="gradient-text">Result</span>
            </h2>
            <p className="section-subheading mt-4 mx-auto">
              Every automation I build follows a clear, reliable flow — designed for your specific business needs.
            </p>
          </div>
        </ScrollReveal>

        {/* Workflow visualization */}
        <div className="relative">
          {/* Connection line - desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-accent/20 via-accent/40 to-accent/20 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <ScrollReveal key={step.label} delay={index * 0.15}>
                <div className="flex flex-col items-center text-center">
                  {/* Node */}
                  <motion.div
                    className="w-20 h-20 rounded-2xl bg-card border-2 border-accent/30 flex items-center justify-center mb-5 relative"
                    whileHover={{ scale: 1.05, borderColor: "hsl(210 100% 50%)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <step.icon className="h-8 w-8 text-accent" />
                    {/* Step number */}
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                  </motion.div>

                  {/* Arrow connector for mobile */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden w-0.5 h-8 bg-accent/20 mb-2" />
                  )}

                  <h3 className="text-lg font-bold text-foreground mb-1">{step.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
