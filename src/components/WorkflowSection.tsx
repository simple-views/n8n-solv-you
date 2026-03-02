import { motion } from "framer-motion";
import { Zap, GitBranch, Play, CheckCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  { icon: Zap, label: "Trigger", desc: "Email received, form submitted, or scheduled event", color: "from-accent/30 to-accent/10" },
  { icon: GitBranch, label: "Logic", desc: "Route, filter, and process data intelligently", color: "from-accent/25 to-accent/10" },
  { icon: Play, label: "Action", desc: "Send replies, create tickets, update records", color: "from-accent/20 to-accent/10" },
  { icon: CheckCircle, label: "Result", desc: "Task completed, customer notified, data logged", color: "from-accent/30 to-accent/10" },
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

        <div className="relative">
          {/* Animated connection line - desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 z-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-accent/20 to-accent/10" />
            <motion.div
              className="absolute top-0 h-full w-32 bg-gradient-to-r from-transparent via-accent/60 to-transparent"
              animate={{ x: ["-128px", "calc(100vw)"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <ScrollReveal key={step.label} delay={index * 0.15}>
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} border-2 border-accent/30 flex items-center justify-center mb-5 relative cursor-pointer`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      boxShadow: [
                        "0 0 0px hsl(210 100% 50% / 0)",
                        "0 0 25px hsl(210 100% 50% / 0.2)",
                        "0 0 0px hsl(210 100% 50% / 0)",
                      ],
                    }}
                    transition={{
                      boxShadow: { duration: 2, repeat: Infinity, delay: index * 0.5 },
                      scale: { duration: 0.2 },
                      rotate: { duration: 0.2 },
                    }}
                  >
                    <step.icon className="h-8 w-8 text-accent" />
                    <motion.span
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.15, type: "spring", stiffness: 300 }}
                    >
                      {index + 1}
                    </motion.span>
                  </motion.div>

                  {index < steps.length - 1 && (
                    <div className="md:hidden w-0.5 h-8 relative overflow-hidden mb-2">
                      <div className="absolute inset-0 bg-accent/20" />
                      <motion.div
                        className="absolute left-0 right-0 h-4 bg-gradient-to-b from-transparent via-accent/50 to-transparent"
                        animate={{ y: ["-16px", "32px"] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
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
