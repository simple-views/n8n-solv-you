import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import MagneticButton from "./MagneticButton";
import logoFull from "@/assets/gpflowai-full.png.asset.json";

const FloatingParticle = ({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-accent/20"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
    transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
  />
);

const words = [
  "Repetitive Tasks",
  "WhatsApp Support",
  "Email & Follow-Ups",
  "Lead Qualification",
];

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};

const HeroSection = () => {
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#020617" }}>
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Animated ambient glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]"
        animate={{ x: ["-50%", "-40%", "-60%", "-50%"], y: ["-30%", "-20%", "-40%", "-30%"] }}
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
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(14rem,0.65fr)] lg:gap-8">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-accent/25 backdrop-blur-md"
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
              <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent tracking-wide">
                Done-For-You AI Automation
              </span>
            </motion.span>
          </motion.div>

          {/* Headline with Inline Rotating Word */}
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-display text-primary-foreground leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            I Automate Your{" "}
            <span className="gradient-text relative inline-block min-w-[260px] md:min-w-[320px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[currentWord]}
                  className="inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  {words[currentWord]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />So You Focus on Growth
          </motion.h1>

        {/* Subheadline with Contrast & Visual Accent */}
<motion.div
  className="max-w-2xl mb-10 space-y-4"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
>
  {/* Pain Point */}
  <p className="text-base md:text-lg text-slate-400 leading-relaxed">
    Stop wasting hours on repetitive WhatsApp messages, emails, and missed customer queries.
  </p>

  {/* Solution Block with Glowing Left Border */}
  <div className="border-l-2 border-sky-400/70 pl-4 py-0.5 space-y-2.5">
    <p className="text-lg md:text-xl text-slate-200 font-normal leading-relaxed">
      I build{" "}
      <span className="bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent font-semibold">
        custom done-for-you automation workflows
      </span>{" "}
      that{" "}
      <span className="text-white font-semibold">reply instantly</span>,{" "}
      <span className="text-white font-semibold">capture qualified leads</span>,{" "}
      and keep your business running 24/7.
    </p>

    {/* Clean Inline Benefit Tag */}
    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/10 border border-sky-400/25 text-sky-300">
      <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
      No Expensive SaaS • No New Hire
    </div>
  </div>
</motion.div>

          {/* Primary CTA Button */}
          <motion.div
            className="flex flex-col items-start gap-3"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <MagneticButton radius={40} strength={14}>
              <motion.div
                whileHover="hover"
                initial="rest"
                animate="rest"
                variants={{ rest: { scale: 1 }, hover: { scale: 1.03 } }}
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
                  <motion.span
                    className="ml-2 inline-flex"
                    variants={{ rest: { x: 0 }, hover: { x: 4 } }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.span>
                </Button>
              </motion.div>
            </MagneticButton>
            <p className="text-xs text-primary-foreground/50">
              No pitch. Just a real conversation about your workflow.
            </p>
          </motion.div>
        </div>
        <motion.div
          className="mx-auto mt-8 w-full max-w-[19rem] lg:mt-0 lg:max-w-[18rem] 2xl:max-w-[21rem]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
        >
          <img
            src={logoFull.url}
            alt="GPFlowAI — AI Automation for Business Growth"
            className="h-auto w-full object-contain"
          />
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
