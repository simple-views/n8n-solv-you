import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const AnimatedCounter = ({ target, label }: { target: string; label: string }) => {
  const numericPart = parseInt(target);
  const suffix = target.replace(/\d+/, "");
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * numericPart));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericPart]);

  return (
    <div ref={ref}>
      <div className="text-2xl md:text-3xl font-bold text-accent tabular-nums">
        {count}{suffix}
      </div>
      <div className="text-sm text-primary-foreground/50">{label}</div>
    </div>
  );
};

const FloatingParticle = ({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-accent/20"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{
      y: [0, -20, 0],
      opacity: [0.2, 0.5, 0.2],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const HeroSection = () => {
  const words = ["Email & Support", "Repetitive Tasks", "Customer Queries"];
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Animated glow that moves */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]"
        animate={{
          x: ["-50%", "-40%", "-60%", "-50%"],
          y: ["-30%", "-20%", "-40%", "-30%"],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "30%", left: "50%" }}
      />

      {/* Floating particles */}
      <FloatingParticle delay={0} x="10%" y="20%" size={6} />
      <FloatingParticle delay={1} x="80%" y="30%" size={4} />
      <FloatingParticle delay={2} x="60%" y="70%" size={8} />
      <FloatingParticle delay={0.5} x="25%" y="60%" size={5} />
      <FloatingParticle delay={1.5} x="75%" y="80%" size={3} />
      <FloatingParticle delay={3} x="40%" y="15%" size={7} />

      <div className="relative z-10 w-full section-padding pt-28 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-accent/10 text-accent border border-accent/20 mb-6"
              animate={{ boxShadow: ["0 0 0px hsl(210 100% 50% / 0)", "0 0 20px hsl(210 100% 50% / 0.15)", "0 0 0px hsl(210 100% 50% / 0)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Automation Consultant
            </motion.span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-display text-primary-foreground leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            I Automate Your{" "}
            <span className="gradient-text relative inline-block min-w-[200px]">
              <motion.span
                key={currentWord}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {words[currentWord]}
              </motion.span>
            </span>
            <br />So You Focus on Growth
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-primary-foreground/60 max-w-2xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Stop wasting hours on repetitive emails and missed customer queries.
            I build custom automation workflows that save time, reduce errors, and keep your business running smoothly — without expensive SaaS tools.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" className="cta-gradient text-accent-foreground border-0 px-8 py-6 text-base font-semibold hover:opacity-90 transition-opacity">
                <Calendar className="mr-2 h-5 w-5" />
                Book Free Consultation
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-base">
                View Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Stats */}
          <motion.div
            className="mt-16 flex flex-wrap gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <AnimatedCounter target="50+" label="Workflows Built" />
            <AnimatedCounter target="200+" label="Hours Saved Monthly" />
            <AnimatedCounter target="100%" label="Custom Solutions" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
