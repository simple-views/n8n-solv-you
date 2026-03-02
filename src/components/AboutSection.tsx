import { User } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const AboutSection = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-10 items-start">
          <ScrollReveal>
            <div className="w-40 h-40 md:w-full md:h-auto md:aspect-square rounded-2xl bg-primary/5 border border-border flex items-center justify-center mx-auto md:mx-0">
              <User className="h-20 w-20 text-muted-foreground/30" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">About Me</span>
              <h2 className="section-heading mt-3 text-foreground mb-6">
                Hi, I'm <span className="gradient-text">Your Name</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm an independent automation consultant specializing in building smart,
                  reliable workflows for businesses that want to stop wasting time on manual tasks.
                </p>
                <p>
                  My focus is simple: understand your business process, identify what can be automated,
                  and build custom solutions using n8n that actually work — day after day, without breaking.
                </p>
                <p>
                  I believe in practical automation that delivers real value. No over-engineering,
                  no unnecessary complexity. Just clean, efficient workflows tailored to what you need.
                </p>
                <p className="text-foreground font-medium">
                  Every project I take on is an opportunity to make someone's work life easier.
                  That's what drives me.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
