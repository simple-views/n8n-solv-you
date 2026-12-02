import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import MagneticButton from "./MagneticButton";

const FloatingParticle = ({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-accent/20"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
    transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
  />
);

const rotatingServices = [
  "Repetitive Tasks",
  "WhatsApp Support",
  "Email & Follow-Ups",
  "Lead Qualification",
];

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};

const HeroSection = () => {
  const [currentService, setCurrentService] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentService((current) => (current + 1) % rotatingServices.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#020617" }}>
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]"
        animate={{ x: ["-50%", "-40%", "-60%", "-50%"], y: ["-30%", "-20%", "-40%", "-30%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "30%", left: "50%" }}
      />

      <FloatingParticle delay={0} x="10%" y="20%" size={6} />
      <FloatingParticle delay={1} x="80%" y="30%" size={4} />
      <FloatingParticle delay={2} x="60%" y="70%" size={8} />
      <FloatingParticle delay={0.5} x="25%" y="60%" size={5} />
      <FloatingParticle delay={1.5} x="75%" y="80%" size={3} />
      <FloatingParticle delay={3} x="40%" y="15%" size={7} />

      <div className="relative z-10 w-full section-padding pt-20 pb-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold mb-4 border border-accent/25 backdrop-blur-md"
              style={{ background: "linear-gradient(135deg, hsl(var(--accent) / 0.12), hsl(var(--accent) / 0.04))" }}
              animate={{
                boxShadow: [
                  "0 0 0px hsl(210 100% 50% / 0), inset 0 0 0px hsl(210 100% 50% / 0)",
                  "0 0 24px hsl(210 100% 50% / 0.18), inset 0 0 12px hsl(210 100% 50% / 0.06)",
                  "0 0 0px hsl(210 100% 50% / 0), inset 0 0 0px hsl(210 100% 50% / 0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <motion.span className="relative flex h-2 w-2">
                <motion.span
                  className="absolute inline-flex h-full w-full rounded-full bg-accent"
                  animate={{ scale: [1, 2, 1], opacity: [0.75, 0, 0.75] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </motion.span>
              <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
                Done-For-You AI Automation
              </span>
            </motion.span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-4xl lg:text-6xl xl:text-7xl font-bold font-display text-primary-foreground leading-[1.1] mb-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            I Automate Your <span className="text-accent">WhatsApp &amp; Support</span>
            <br />So You Focus on Growth
          </motion.h1>

          <div className="mb-4 min-h-7 text-base md:text-lg font-medium text-accent" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentService}
                className="inline-block"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
              >
                {rotatingServices[currentService]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            className="text-lg md:text-xl text-primary-foreground/75 max-w-2xl mb-5 leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Stop wasting hours on repetitive WhatsApp messages, emails, and missed customer queries. I build custom done-for-you automation workflows that reply instantly, capture qualified leads, and keep your business running smoothly — without expensive SaaS software.
          </motion.p>

          <motion.div
            className="flex flex-col items-start gap-3"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <MagneticButton radius={40} strength={14}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                initial={{ scale: 1 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="group border-0 px-7 py-3.5 text-base font-semibold text-white rounded-[10px] transition-all duration-[250ms] ease-in-out hover:shadow-[0_0_28px_rgba(99,102,241,0.5)]"
                  style={{ background: "linear-gradient(135deg, #2563EB, #6366F1)" }}
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Request a Discovery Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </MagneticButton>
            <p className="text-xs text-primary-foreground/50">
              No pitch. Just a real conversation about your workflow.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;