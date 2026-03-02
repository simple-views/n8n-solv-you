import { Mail, HelpCircle, ClipboardList, Clock } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const problems = [
  {
    icon: Mail,
    title: "Repeating Manual Email Replies",
    description: "Spending hours typing the same responses to common queries, day after day.",
  },
  {
    icon: HelpCircle,
    title: "Missing Customer Queries",
    description: "Important messages slip through the cracks when there's no system in place.",
  },
  {
    icon: ClipboardList,
    title: "No Support Tracking System",
    description: "Without proper tracking, issues get lost and customers feel ignored.",
  },
  {
    icon: Clock,
    title: "Too Much Manual Work",
    description: "Your time is spent on repetitive tasks instead of growing your business.",
  },
];

const ProblemsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">The Problem</span>
            <h2 className="section-heading mt-3 text-foreground">Sound Familiar?</h2>
            <p className="section-subheading mt-4 mx-auto">
              These are the everyday struggles I hear from business owners — and exactly what I help fix.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <ScrollReveal key={problem.title} delay={index * 0.1}>
              <motion.div
                className="card-elevated p-8 flex gap-5 cursor-pointer"
                whileHover={{ x: 6 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className="flex-shrink-0 w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <problem.icon className="h-6 w-6 text-destructive" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemsSection;
