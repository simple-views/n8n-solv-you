import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import ganeshPhoto from "@/assets/ganesh-photo.jpeg";

const AboutSection = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-10 items-start">
          <ScrollReveal>
            <motion.div
              className="w-40 h-40 md:w-full md:h-auto md:aspect-square rounded-2xl overflow-hidden mx-auto md:mx-0 relative group"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <img src={ganeshPhoto} alt="Ganesh Patil" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">About Me</span>
              <h2 className="section-heading mt-3 text-foreground mb-6">
                Hi, I'm <span className="gradient-text">Ganesh Patil</span>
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
                <motion.p
                  className="text-foreground font-medium"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  Every project I take on is an opportunity to make someone's work life easier.
                  That's what drives me.
                </motion.p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
