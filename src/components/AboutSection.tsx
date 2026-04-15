import { motion, useMotionValue, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import ganeshPhoto from "@/assets/ganesh-photo.jpeg";
import { Zap, Target, Lightbulb, Rocket } from "lucide-react";

const stats = [
  { number: "50+", label: "Workflows Built", icon: Zap },
  { number: "30+", label: "Happy Clients", icon: Target },
  { number: "3+", label: "Years Experience", icon: Lightbulb },
  { number: "99%", label: "Uptime Rate", icon: Rocket },
];

const values = [
  {
    title: "Business-First Thinking",
    desc: "I understand your process before writing a single workflow.",
  },
  {
    title: "Clean & Reliable",
    desc: "No over-engineering. Just efficient, maintainable systems.",
  },
  {
    title: "End-to-End Ownership",
    desc: "From audit to deployment to support — I handle it all.",
  },
];

const AboutSection = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-32 overflow-hidden" style={{ background: "#020617" }}>
      {/* Background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(210 100% 50% / 0.06) 1px, transparent 1px), linear-gradient(90deg, hsl(210 100% 50% / 0.06) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.07]"
          style={{ background: "radial-gradient(circle, hsl(210 100% 60%), transparent 70%)" }}
        />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.05]"
          style={{ background: "radial-gradient(circle, hsl(160 100% 50%), transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] border mb-6"
              style={{
                background: "linear-gradient(135deg, hsl(210 100% 50% / 0.1), hsl(160 100% 50% / 0.05))",
                borderColor: "hsl(210 100% 50% / 0.2)",
                color: "hsl(210 100% 70%)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.span>
            <h2 className="section-heading text-foreground">
              The Mind Behind{" "}
              <span className="gradient-text">Your Automation</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-[350px_1fr] gap-12 lg:gap-16 items-start">
          {/* Photo card with 3D tilt */}
          <ScrollReveal direction="left">
            <motion.div
              className="relative mx-auto lg:mx-0 group cursor-pointer"
              style={{ perspective: 800, rotateX, rotateY }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                x.set(e.clientX - rect.left - rect.width / 2);
                y.set(e.clientY - rect.top - rect.height / 2);
              }}
              onMouseLeave={() => { x.set(0); y.set(0); }}
            >
              {/* Glow behind photo */}
              <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: "linear-gradient(135deg, hsl(210 100% 50% / 0.3), hsl(160 100% 50% / 0.2))" }}
              />
              <div
                className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden border"
                style={{
                  background: "linear-gradient(135deg, hsl(220 30% 12% / 0.6), hsl(220 30% 8% / 0.8))",
                  borderColor: "hsl(210 100% 50% / 0.15)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <img
                  src={ganeshPhoto}
                  alt="Ganesh Patil — Automation Expert"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: "linear-gradient(to top, #020617 0%, transparent 50%)" }}
                />
                {/* Name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.h3
                    className="text-xl font-bold text-foreground"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    Ganesh Patil
                  </motion.h3>
                  <motion.p
                    className="text-sm mt-1"
                    style={{ color: "hsl(210 100% 70%)" }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    n8n Automation Consultant
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Right content */}
          <div className="space-y-10">
            {/* Bio */}
            <ScrollReveal delay={0.1}>
              <div className="space-y-5">
                <p className="text-lg leading-relaxed" style={{ color: "hsl(220 15% 70%)" }}>
                  I'm an independent automation consultant who builds{" "}
                  <span className="text-foreground font-medium">smart, reliable workflows</span>{" "}
                  for businesses tired of wasting time on manual tasks. My focus? Understand your process,
                  find what can be automated, and build custom n8n solutions that{" "}
                  <span className="text-foreground font-medium">actually work — day after day</span>.
                </p>
                <motion.p
                  className="text-lg leading-relaxed font-medium"
                  style={{ color: "hsl(210 100% 70%)" }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  "Every project I take on is an opportunity to make someone's work life easier.
                  That's what drives me."
                </motion.p>
              </div>
            </ScrollReveal>

            {/* Stats row */}
            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="relative p-4 rounded-xl text-center border group"
                    style={{
                      background: "linear-gradient(135deg, hsl(220 30% 10% / 0.6), hsl(220 30% 6% / 0.8))",
                      borderColor: "hsl(210 100% 50% / 0.1)",
                      backdropFilter: "blur(12px)",
                    }}
                    whileHover={{
                      borderColor: "hsl(210 100% 50% / 0.3)",
                      y: -4,
                    }}
                    transition={{ duration: 0.3 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    // @ts-ignore
                    transitionDelay={`${i * 0.1}s`}
                  >
                    <stat.icon className="w-5 h-5 mx-auto mb-2" style={{ color: "hsl(210 100% 60%)" }} />
                    <div className="text-2xl font-bold text-foreground">{stat.number}</div>
                    <div className="text-xs mt-1" style={{ color: "hsl(220 15% 55%)" }}>{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Values */}
            <ScrollReveal delay={0.3}>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.15em]" style={{ color: "hsl(210 100% 65%)" }}>
                  My Approach
                </h3>
                <div className="space-y-3">
                  {values.map((v, i) => (
                    <motion.div
                      key={v.title}
                      className="flex items-start gap-4 p-4 rounded-xl border group cursor-default"
                      style={{
                        background: "linear-gradient(135deg, hsl(220 30% 10% / 0.4), hsl(220 30% 6% / 0.6))",
                        borderColor: "hsl(210 100% 50% / 0.08)",
                      }}
                      whileHover={{
                        borderColor: "hsl(210 100% 50% / 0.25)",
                        background: "linear-gradient(135deg, hsl(220 30% 12% / 0.6), hsl(220 30% 8% / 0.8))",
                      }}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i, duration: 0.4 }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          background: "linear-gradient(135deg, hsl(210 100% 50% / 0.15), hsl(160 100% 50% / 0.08))",
                        }}
                      >
                        <span className="text-sm" style={{ color: "hsl(210 100% 65%)" }}>{`0${i + 1}`}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{v.title}</h4>
                        <p className="text-sm mt-1" style={{ color: "hsl(220 15% 55%)" }}>{v.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
